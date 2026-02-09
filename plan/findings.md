# VSCode Extension Development - Boilerplate & Best Practices Findings

## Official Tooling

### Yeoman Generator (yo code)
The official Microsoft approach for scaffolding VSCode extensions:

**Installation:**
```bash
# One-time use (no installation)
npx --package yo --package generator-code -- yo code

# Or install globally
npm install --global yo generator-code
yo code
```

**What it provides:**
- TypeScript or JavaScript project templates
- Pre-configured build system (unbundled or with bundler)
- Debug configuration (launch.json, tasks.json)
- Package.json with proper structure
- Basic "Hello World" command example
- Git repository initialization
- Extension manifest structure

**Source:** [Official VSCode Extension Documentation](https://code.visualstudio.com/api/get-started/your-first-extension)

---

## Community Boilerplates

### 1. antfu/starter-vscode
**Repository:** https://github.com/antfu/starter-vscode

A modern, opinionated starter template by Anthony Fu (Vue.js core team member).

**Expected features (based on author's other projects):**
- Modern TypeScript setup
- Likely includes ESLint with @antfu/eslint-config
- Minimal, clean structure
- Good for developers who prefer modern tooling

### 2. tjx666/vscode-extension-boilerplate
**Repository:** https://github.com/tjx666/vscode-extension-boilerplate

Described as "an awesome boilerplate" for VSCode extension development.

**Note:** Both repositories require direct inspection to see full feature sets.

---

## Key VSCode Extension Concepts

### 1. Extension Structure
- **package.json**: Extension manifest with metadata, commands, keybindings, and contribution points
- **src/extension.ts**: Main entry point with `activate()` and `deactivate()` functions
- **Contribution Points**: Static declarations in package.json to extend VSCode functionality

### 2. Webview API
For creating custom UI (relevant for full-width agent interface):

**Key capabilities:**
- Fully customizable views within VSCode
- Can create complex UIs beyond native API support
- Used by built-in Markdown extension for previews
- Can be placed in sidebar, panel, or as standalone views
- Supports HTML/CSS/JavaScript for custom interfaces

**Resources:**
- [Webview API Guide](https://code.visualstudio.com/api/extension-guides/webview)
- [Webview UI Toolkit](https://github.com/microsoft/vscode-webview-ui-toolkit) - Component library for webviews

**View Containers:**
- Can contribute custom View Containers to Activity Bar or Panel
- Users can drag View Containers between Activity Bar and Panel
- Individual Views can be moved independently

### 3. Keybindings System
For implementing hot keys (save, trust, run):

**Configuration in package.json:**
```json
{
  "contributes": {
    "commands": [
      {
        "command": "extension.commandId",
        "title": "Command Title"
      }
    ],
    "keybindings": [
      {
        "command": "extension.commandId",
        "key": "ctrl+shift+k",
        "mac": "cmd+shift+k",
        "when": "editorTextFocus"
      }
    ]
  }
}
```

**Features:**
- Declarative keybinding definitions in package.json
- Platform-specific bindings (Windows/Linux vs Mac)
- Context-aware bindings using "when" clauses
- Integrates with VSCode's native keybinding system
- Shows up in Default Keyboard Shortcuts UI

**Resource:** [Contribution Points Documentation](https://code.visualstudio.com/api/references/contribution-points)

---

## Recommended Starting Approach

### For This Project:

1. **Start with Official Generator**
   - Use `yo code` to create initial TypeScript extension
   - Provides solid foundation with proper configuration
   - Well-documented and maintained by Microsoft

2. **Inspect Community Boilerplates**
   - Clone antfu/starter-vscode and tjx666/vscode-extension-boilerplate
   - Review their structure for modern patterns
   - Adopt useful patterns (linting, build setup, etc.)

3. **Key Technologies Needed**
   - **TypeScript**: Primary language for extension development
   - **Webview API**: For full-width agent UI
   - **Commands API**: For registering agent actions
   - **Keybindings**: For hot key system
   - **View Containers**: For panel/sidebar integration

4. **Development Workflow**
   - Press F5 to launch Extension Development Host
   - Use "Developer: Reload Window" for quick iteration
   - Built-in debugging with breakpoints
   - Hot reload during development

---

## Next Steps for Implementation

Based on the plan structure:

1. **0.1.b** ✅ - Document findings (this file)
2. **0.2** - Set up development environment and run in editor
3. **1.1** - Implement editor detection (Cursor vs Kiro vs Antigravity)
4. **1.2-1.5** - Build core agent features using Webview API
5. **2.x** - Implement hot key system using keybindings contribution point

---

## Additional Resources

- [VSCode Extension API Reference](https://code.visualstudio.com/api/references/vscode-api)
- [Extension Samples Repository](https://github.com/microsoft/vscode-extension-samples)
- [UX Guidelines](https://code.visualstudio.com/api/ux-guidelines/overview)
- [Extension Manifest Schema](https://code.visualstudio.com/api/references/extension-manifest)

---

*Content was rephrased for compliance with licensing restrictions*
