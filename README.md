# Agent Mode

Transform VSCode forks into agents - providing Cursor-style agent mode functionality with support for VS Code, Kiro, and Antigravity.

## Overview

Agent Mode is a VSCode extension that brings autonomous AI-powered coding assistance to VSCode and its forks (Cursor, Kiro, Antigravity). It provides a full-width agent interface with hot key support for quick actions.

## Features

### Planned Features

- **Editor Detection**: Automatically detect which VSCode fork is running (Cursor, Kiro, Antigravity)
- **Full-Width Agent UI**: Immersive agent interface that spans the entire editor width
- **Chrome Toggle**: Hide top and left chrome for distraction-free agent mode
- **Hot Key System**: Quick keyboard shortcuts for common actions
  - Save hot key
  - Trust hot key
  - Run hot key
- **Multi-Editor Support**: Works across VS Code, Kiro, Cursor, and Antigravity

## Requirements

- VSCode 1.85.0 or higher (or compatible fork)
- Bun (for development)

## Installation

### From Source

1. Clone the repository
2. Install dependencies: `bun install`
3. Compile: `bun run compile`
4. Press F5 to run in Extension Development Host

## Development

See [DEVELOPMENT.md](DEVELOPMENT.md) for detailed development instructions.

### Quick Start

```bash
# Install dependencies
bun install

# Compile
bun run compile

# Watch mode
bun run watch

# Run tests
bun run test
```

### Code Style

- TypeScript strict mode
- Single quotes, no semicolons
- Functional patterns preferred

## Extension Settings

This extension will contribute the following settings:

* `agentMode.enable`: Enable/disable Agent Mode
- agentMode.hideChrome: Enable/disable Visible chrome (side bar top ui)
* `agentMode.hotkeys`: Configure hot key bindings

## Known Issues

This is an early development version. See [plan/plan.md](plan/plan.md) for the implementation roadmap.

## Release Notes

### 0.0.1

Initial development version with basic extension structure.

## Contributing

See [plan/plan.md](plan/plan.md) for the current development plan and task list.

## License

TBD
