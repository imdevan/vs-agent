# Context

Extension that transforms VSCode forks into agents - providing cursor agent mode functionality with support for VS Code, Kiro, and Antigravity.

## Definitions

- **VSCode Forks**: Editor variants like Cursor, Kiro, and Antigravity
- **Agent Mode**: Autonomous AI-powered coding assistance similar to Cursor's agent mode
- **Full Width Agent**: UI component that spans the entire editor width for agent interaction
- **Hot Keys**: Keyboard shortcuts for quick actions (save, trust, run)

# Tasks

- [ ] 0. Development strategy
  - [ ] 0.1 boilerplate code
    - [x] 0.1.a check online for resonable boilerplate or recommended starting places
    - [x] 0.1.b put findings in plan/findings.md
  - [x] 0.2 generate boilerplate
  - [ ] 0.3 run in editor

- [ ] 1. Core Agent Features
  - [ ] 1.1 Detect editor
  - [ ] 1.2 Use built in editor_agent
  - [ ] 1.3 Enable built in editor_agent to go full width
  - [ ] 1.4 Add trigger to hide chrome at top and left of screen
  - [ ] 1.5 Integrate hot key system into existing editor keybinding system

- [ ] 2. Hot Key System
  - [ ] 2.1 Implement save hot key
  - [ ] 2.2 Implement trust hot key
  - [ ] 2.3 Implement run hot key
  - [ ] 2.4 Configure hot keys for Kiro
  - [ ] 2.5 Configure hot keys for Cursor
  - [ ] 2.6 Configure hot keys for Antigravity

- [ ] 3. Editor Support
  - [ ] 3.1 VS Code Integration
  - [ ] 3.2 Kiro Integration
  - [ ] 3.3 Antigravity Integration

- [ ] 4. Deployment
  - [ ] 4.1 Package Extension
  - [ ] 4.2 Distribution Strategy

- [ ] 5. Testing
  - [ ] 5.1 Unit Tests
  - [ ] 5.2 Integration Tests
  - [ ] 5.3 User Acceptance Testing
