import * as vscode from "vscode";
import { Finding, findingsToDiagnostics, groupByFile, scanDocument, scanWorkspace } from "./scanner";

const findingsByFile = new Map<string, Finding[]>();
let diagnostics: vscode.DiagnosticCollection | undefined;
let outputChannel: vscode.OutputChannel | undefined;

function getDiagnosticCollection(context: vscode.ExtensionContext): vscode.DiagnosticCollection {
  if (diagnostics) {
    return diagnostics;
  }
  diagnostics = vscode.languages.createDiagnosticCollection("leak-guard");
  context.subscriptions.push(diagnostics);
  return diagnostics;
}

function getOutputChannel(context: vscode.ExtensionContext): vscode.OutputChannel {
  if (outputChannel) {
    return outputChannel;
  }
  outputChannel = vscode.window.createOutputChannel("Leak Guard");
  context.subscriptions.push(outputChannel);
  return outputChannel;
}

function updateStore(findings: Finding[]): void {
  findingsByFile.clear();
  const grouped = groupByFile(findings);
  for (const [k, values] of grouped) {
    findingsByFile.set(k, values);
  }
}

function publishDiagnostics(dc: vscode.DiagnosticCollection, findings: Finding[]): void {
  dc.clear();
  const grouped = groupByFile(findings);
  for (const [k, fileFindings] of grouped) {
    const uri = vscode.Uri.parse(k);
    dc.set(uri, findingsToDiagnostics(fileFindings));
  }
}

function findingSummary(findings: Finding[], limit = 20): string {
  if (findings.length === 0) {
    return "No potential secrets found.";
  }
  const lines = findings.slice(0, limit).map((f) => {
    const rel = vscode.workspace.asRelativePath(f.uri);
    return `- ${f.name}: ${rel}:${f.line + 1}`;
  });
  if (findings.length > limit) {
    lines.push(`- ...and ${findings.length - limit} more`);
  }
  return lines.join("\n");
}

async function scanCurrentFile(context: vscode.ExtensionContext): Promise<void> {
  const dc = getDiagnosticCollection(context);
  const editor = vscode.window.activeTextEditor;
  if (!editor) {
    void vscode.window.showWarningMessage("Leak Guard: Open a file to scan.");
    return;
  }

  const findings = await scanDocument(editor.document);
  updateStore(findings);
  publishDiagnostics(dc, findings);

  if (findings.length === 0) {
    void vscode.window.showInformationMessage("Leak Guard: No potential secrets found in this file.");
    return;
  }

  void vscode.window.showWarningMessage(`Leak Guard: Found ${findings.length} potential secret(s) in current file.`);
  const channel = getOutputChannel(context);
  channel.clear();
  channel.appendLine("Leak Guard scan results (current file):");
  channel.appendLine(findingSummary(findings, 100));
  channel.show(true);
}

async function scanEntireWorkspace(context: vscode.ExtensionContext, folder?: vscode.Uri): Promise<void> {
  const dc = getDiagnosticCollection(context);
  const findings = await scanWorkspace(folder);
  updateStore(findings);
  publishDiagnostics(dc, findings);

  const scope = folder ? `folder "${vscode.workspace.asRelativePath(folder)}"` : "workspace";
  if (findings.length === 0) {
    void vscode.window.showInformationMessage(`Leak Guard: No potential secrets found in ${scope}.`);
    return;
  }

  void vscode.window.showWarningMessage(`Leak Guard: Found ${findings.length} potential secret(s) in ${scope}.`);
  const channel = getOutputChannel(context);
  channel.clear();
  channel.appendLine(`Leak Guard scan results (${scope}):`);
  channel.appendLine(findingSummary(findings, 200));
  channel.show(true);
}

async function redactCurrentFileFindings(): Promise<void> {
  const editor = vscode.window.activeTextEditor;
  if (!editor) {
    void vscode.window.showWarningMessage("Leak Guard: Open a file to redact findings.");
    return;
  }
  const key = editor.document.uri.toString();
  const findings = (findingsByFile.get(key) ?? []).slice().sort((a, b) => b.line - a.line || b.startChar - a.startChar);
  if (findings.length === 0) {
    void vscode.window.showInformationMessage("Leak Guard: No stored findings for this file. Run a scan first.");
    return;
  }

  await editor.edit((editBuilder) => {
    for (const f of findings) {
      const range = new vscode.Range(f.line, f.startChar, f.line, f.endChar);
      editBuilder.replace(range, `<REDACTED:${f.name}>`);
    }
  });

  void vscode.window.showInformationMessage(`Leak Guard: Redacted ${findings.length} finding(s) in current file.`);
}

export function activate(context: vscode.ExtensionContext): void {
  context.subscriptions.push(
    vscode.commands.registerCommand("leakGuard.scanCurrentFile", async () => {
      await scanCurrentFile(context);
    })
  );

  context.subscriptions.push(
    vscode.commands.registerCommand("leakGuard.scanWorkspace", async () => {
      await scanEntireWorkspace(context);
    })
  );

  context.subscriptions.push(
    vscode.commands.registerCommand("leakGuard.scanFolder", async (folderUri: vscode.Uri) => {
      await scanEntireWorkspace(context, folderUri);
    })
  );

  context.subscriptions.push(
    vscode.commands.registerCommand("leakGuard.redactCurrentFileFindings", async () => {
      await redactCurrentFileFindings();
    })
  );
}

export function deactivate(): void {
  findingsByFile.clear();
}
