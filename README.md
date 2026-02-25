# 🛡️ Leak Guard for VS Code

[![Visual Studio Marketplace](https://img.shields.io/visual-studio-marketplace/v/local-dev.leak-guard?style=for-the-badge&logo=visual-studio-code)](https://marketplace.visualstudio.com/items?itemName=local-dev.leak-guard)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

**Leak Guard** is a powerful VS Code extension designed to keep your secrets secret. It automatically scans your workspace for accidentally leaked API keys, tokens, and sensitive credentials before they make it into your git history.

## ✨ Features

- **🔍 Smart Scanning**: Detects 50+ patterns of sensitive data including AI keys, Cloud credentials, and Database strings.
- **🚀 Flexible Scope**: Scan the current file, a specific folder, or your entire workspace.
- **🛡️ Instant Redaction**: Redact all identified secrets in a file with a single command.
- **🖱️ Context Integration**: Quick access via Editor and Explorer context menus.
- **📊 Real-time Diagnostics**: Highlights findings directly in the editor with detailed tooltips.

## 🛠️ Supported Secret Patterns

Leak Guard detects a wide range of sensitive information, including:

- **AI & LLM**: OpenAI, Anthropic, Cohere, Pinecone, and more.
- **Cloud Providers**: AWS (Access Key ID/Secret), Google Cloud, Azure.
- **Developer Platforms**: GitHub, GitLab, Stripe, Twilio, SendGrid.
- **Databases**: MongoDB, PostgreSQL, Redis, MySQL connection strings.
- **Security**: Private Key headers (RSA, SSH, etc.), generic API tokens.

## 🚀 Getting Started

### Installation

1. Open **Visual Studio Code**.
2. Go to the **Extensions** view (`Ctrl+Shift+X`).
3. Search for **Leak Guard**.
4. Click **Install**.

### Usage

- **Scan Current File**: Right-click anywhere in an open file and select `Leak Guard: Scan Current File`.
- **Scan Folder**: Right-click a folder in the Explorer sidebar and select `Leak Guard: Scan Folder`.
- **Scan Workspace**: Open the Command Palette (`Ctrl+Shift+P`) and type `Leak Guard: Scan Entire Workspace`.
- **Redact Findings**: Open the Command Palette and type `Leak Guard: Redact Findings in Current File`.

## 🔧 Development

If you want to contribute to Leak Guard or run it from source:

1. Clone the repository:
   ```bash
   git clone https://github.com/felixondesk/leak-guard.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Compile the extension:
   ```bash
   npm run build
   ```
4. Press `F5` to open a new VS Code window with the extension loaded.

## 📝 Notes

- **Performance**: Large files and common build/cache folders (e.g., `node_modules`, `.git`) are automatically skipped.
- **False Positives**: Security scanning is heuristic. Some patterns might be broad to ensure higher recall. Always verify findings before redact.

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---
Built with ❤️ for a more secure developer experience.
