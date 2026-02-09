# Development Guide

## Setup

Generated using official Yeoman generator (`yo code`).

1. Install dependencies:
```bash
bun install
```

2. Compile the extension:
```bash
bun run compile
```

## Running in Editor

### Method 1: Using VSCode Debug (F5)
1. Open this project in VSCode/Kiro/Cursor
2. Press `F5` or go to Run > Start Debugging
3. A new Extension Development Host window will open
4. Test the extension with `Cmd+Shift+P` > "Hello World"

### Method 2: Watch Mode
1. Run `bun run watch` in terminal
2. Press `F5` to launch Extension Development Host
3. Changes will auto-compile (reload window with `Cmd+R` to see changes)

## Project Structure

```
.
├── src/
│   ├── extension.ts           # Main extension entry point
│   └── test/                  # Test files
├── out/                       # Compiled output (generated)
├── .vscode/
│   ├── launch.json            # Debug configuration
│   ├── tasks.json             # Build tasks
│   └── settings.json          # Editor settings
├── package.json               # Extension manifest
└── tsconfig.json              # TypeScript configuration
```

## Code Style

- TypeScript strict mode enabled
- Single quotes, no semicolons
- Functional patterns (arrow functions, const)
- Using bun for package management

## Available Commands

- `bun run compile` - Compile TypeScript
- `bun run watch` - Watch mode compilation
- `bun run lint` - Run ESLint
- `bun run test` - Run tests

## Next Steps

See `plan/plan.md` for the implementation roadmap.
