import * as vscode from "vscode";
import { secretPatterns } from "./patterns";

const MAX_FILE_BYTES = 1024 * 1024; // 1MB
const EXCLUDED_GLOB = "**/{node_modules,.git,dist,build,out,.next,.turbo,coverage,.cache}/**";
const EXCLUDED_FILE_NAMES = new Set([
  "package-lock.json",
  "pnpm-lock.yaml",
  "yarn.lock",
  "bun.lockb"
]);

function shouldSkipByName(uri: vscode.Uri): boolean {
  const normalized = uri.fsPath.replace(/\\/g, "/").toLowerCase();
  const baseName = normalized.split("/").at(-1) ?? "";
  if (EXCLUDED_FILE_NAMES.has(baseName)) {
    return true;
  }
  return baseName.endsWith(".min.js") || baseName.endsWith(".min.css") || baseName.endsWith(".map");
}

export type Finding = {
  uri: vscode.Uri;
  filePath: string;
  line: number;
  startChar: number;
  endChar: number;
  name: string;
  value: string;
};

function isProbablyText(content: string): boolean {
  return !/\u0000/.test(content);
}

function redactPreview(value: string): string {
  if (value.length <= 8) {
    return "***";
  }
  return `${value.slice(0, 4)}...${value.slice(-4)}`;
}

function getLineStarts(text: string): number[] {
  const starts = [0];
  for (let i = 0; i < text.length; i += 1) {
    if (text.charCodeAt(i) === 10) {
      starts.push(i + 1);
    }
  }
  return starts;
}

function offsetToLineChar(offset: number, lineStarts: number[]): { line: number; char: number } {
  let low = 0;
  let high = lineStarts.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (lineStarts[mid] <= offset) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  const line = Math.max(0, high);
  return { line, char: offset - lineStarts[line] };
}

export function findingsToDiagnostics(findings: Finding[]): vscode.Diagnostic[] {
  return findings.map((f) => {
    const range = new vscode.Range(f.line, f.startChar, f.line, f.endChar);
    const d = new vscode.Diagnostic(
      range,
      `${f.name} detected: ${redactPreview(f.value)}`,
      vscode.DiagnosticSeverity.Warning
    );
    d.source = "Leak Guard";
    d.code = "leak-guard.secret";
    return d;
  });
}

function scanTextForSecrets(uri: vscode.Uri, text: string): Finding[] {
  const findings: Finding[] = [];
  const lineStarts = getLineStarts(text);
  const seen = new Set<string>();
  for (const entry of secretPatterns) {
    const regex = new RegExp(entry.pattern.source, entry.pattern.flags);
    let match: RegExpExecArray | null = regex.exec(text);
    while (match !== null) {
      const value = match[0];
      const start = match.index;
      const end = start + value.length;
      const dedupeKey = `${start}:${end}:${value}`;
      if (seen.has(dedupeKey)) {
        match = regex.exec(text);
        continue;
      }
      seen.add(dedupeKey);
      const startPos = offsetToLineChar(start, lineStarts);
      const endPos = offsetToLineChar(end, lineStarts);
      const startChar = startPos.char;
      const endChar = endPos.line === startPos.line ? endPos.char : startPos.char + value.length;

      findings.push({
        uri,
        filePath: uri.fsPath,
        line: startPos.line,
        startChar,
        endChar,
        name: entry.name,
        value
      });
      match = regex.exec(text);
    }
  }
  return findings;
}

export async function scanDocument(doc: vscode.TextDocument): Promise<Finding[]> {
  return scanTextForSecrets(doc.uri, doc.getText());
}

export async function scanFile(uri: vscode.Uri): Promise<Finding[]> {
  const stat = await vscode.workspace.fs.stat(uri);
  if (stat.size > MAX_FILE_BYTES) {
    return [];
  }
  const raw = await vscode.workspace.fs.readFile(uri);
  const text = Buffer.from(raw).toString("utf8");
  if (!isProbablyText(text)) {
    return [];
  }
  return scanTextForSecrets(uri, text);
}

export async function scanWorkspace(folderUri?: vscode.Uri): Promise<Finding[]> {
  const include = folderUri
    ? new vscode.RelativePattern(folderUri, "**/*")
    : "**/*";
  const files = await vscode.workspace.findFiles(include, EXCLUDED_GLOB);
  const all: Finding[] = [];
  for (const uri of files) {
    if (shouldSkipByName(uri)) {
      continue;
    }
    try {
      const findings = await scanFile(uri);
      all.push(...findings);
    } catch {
      // Ignore inaccessible or malformed files.
    }
  }
  return all;
}

export function groupByFile(findings: Finding[]): Map<string, Finding[]> {
  const m = new Map<string, Finding[]>();
  for (const f of findings) {
    const key = f.uri.toString();
    const current = m.get(key) ?? [];
    current.push(f);
    m.set(key, current);
  }
  return m;
}
