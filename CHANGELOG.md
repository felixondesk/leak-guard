# Changelog

All notable changes to this project will be documented in this file.

## [0.0.1] - 2026-02-25

### Added
- Initial VS Code extension scaffold for Leak Guard.
- Commands for scanning current file, workspace, and folder.
- Command for redacting findings in current file.
- Secret pattern catalog across AI, cloud, dev tools, payments, communication, databases, analytics, monitoring, and generic key/token/password patterns.
- Diagnostic reporting with file/line highlighting.

### Improved
- Reduced false positives by tightening broad patterns and adding context-sensitive matching.
- Deduplicated overlapping matches in scanner results.
- Excluded lockfiles and minified/map artifacts from workspace scan noise.
