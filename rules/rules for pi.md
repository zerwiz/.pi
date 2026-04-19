Pi Agent (pi.dev) Configuration & Development Rules

This document outlines the architecture and implementation standards for extending pi, the minimal terminal coding harness.

1. Core Philosophy

Minimalism: Pi ships with only four core tools: read, write, edit, and bash.

Extensibility: Features like sub-agents, plan modes, and to-do lists are intentionally omitted from the core and should be added via Extensions or Skills.

Hot-Reloading: Use /reload to refresh extensions, skills, and prompts without restarting. Themes hot-reload automatically upon saving.

2. Auto-Discovery & Paths

Pi automatically scans specific directories for resources. Paths are checked in order: Global first, then Project-Local (which overrides global).

Resource Locations

Resource

Global Path (Home Dir)

Project Path (Current Dir)

Extensions

~/.pi/agent/extensions/

.pi/extensions/

Skills

~/.pi/agent/skills/ OR ~/.agents/skills/

.pi/skills/

Prompts

~/.pi/agent/prompts/

.pi/prompts/

Themes

~/.pi/agent/themes/

.pi/themes/

Context

~/.pi/agent/AGENTS.md

./AGENTS.md

Models

~/.pi/agent/models.json

.pi/models.json

Packages

~/.pi/agent/git/ (Source)

.pi/git/

3. Extensions (TypeScript)

Extensions allow you to add tools, slash commands, keyboard shortcuts, and UI components. They use jiti for runtime TypeScript execution.

Implementation Rules

Export: Must export default a function accepting ExtensionAPI.

Hooks: Extensions can hook into lifecycle events like session_start, tool_call, and message_sent.

UI: Extensions can replace the editor, add widgets above/below it, or add a custom status line.

Minimal Template

import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import { Type } from "@sinclair/typebox";

export default function myExtension(pi: ExtensionAPI) {
  // Slash Command
  pi.registerCommand({
    name: "hello",
    description: "Greets the user",
    action: async (args, ctx) => {
      ctx.ui.notify("Extension", `Hello! Args: ${args}`);
    }
  });

  // Tool for the LLM
  pi.registerTool({
    name: "custom_tool",
    description: "Explain what this tool does to the LLM",
    parameters: Type.Object({ input: Type.String() }),
    async execute(params) {
      return { content: [{ type: "text", text: `Processed: ${params.input}` }] };
    }
  });
}


4. Skills (Markdown)

Skills follow the Agent Skills standard. They are self-contained Markdown files that the agent "reads" to gain new capabilities.

Structure: SKILL.md

---
name: my-skill
description: Use this when the user needs to perform [Action X].
---
# My Skill Name
## Setup
```bash
npm install


Usage

./my-script.sh --arg "{{user_input}}"


5. Sub-Agents

Pi intentionally skips built-in "Plan Mode." Implement sub-agents via extensions using the SDK.

Sub-Agent Tool Example

import { createAgentSession } from "@mariozechner/pi-coding-agent";

pi.registerTool({
  name: "spawn_sub_agent",
  description: "Delegates a complex task to an isolated sub-agent",
  parameters: Type.Object({ task: Type.String() }),
  async execute(params, ctx) {
    const { session } = await createAgentSession({});
    const response = await session.prompt(params.task);
    return { content: [{ type: "text", text: `Sub-agent Result: ${response}` }] };
  }
});


6. Custom Models & Providers (models.json)

Define custom endpoints (Ollama, OpenRouter, Local proxies) in models.json.

{
  "providers": {
    "local-ollama": {
      "baseUrl": "http://127.0.0.1:11434/v1",
      "api": "openai-completions",
      "apiKey": "ollama",
      "models": [
        {
          "id": "qwen2.5-coder:latest",
          "contextWindow": 32768,
          "reasoning": true,
          "_launch": true
        }
      ]
    }
  }
}


7. Context & Prompting

AGENTS.md / CLAUDE.md: Concatenated project instructions. Pi crawls upward from CWD.

Prompt Templates: Markdown files in /prompts/. Expand in the editor via /name.

System Prompt: Override with .pi/SYSTEM.md or append via APPEND_SYSTEM.md.

8. Interface & Shortcuts

Essential Commands

/reload: Refreshes all code-based resources (extensions, skills).

/tree: Explore the session history tree and branch off.

/compact: Proactively summarize context to save space.

Keyboard Shortcuts

Ctrl+L: Open the model selector.

Ctrl+P: Cycle through "scoped" (favorite) models.

Shift+Enter: Multi-line mode in the editor.

Ctrl+C (Double): Quit.

Ctrl+O: Collapse/Expand tool outputs.

9. Package Management & Creation

Creating a Package

Add a pi key to package.json to define exports:

{
  "name": "my-pi-package",
  "pi": {
    "extensions": ["./extensions"],
    "skills": ["./skills"],
    "prompts": ["./prompts"],
    "themes": ["./themes"]
  }
}


Installation

pi install npm:@scope/package

pi install git:github.com/user/repo

Use -l flag for project-local installation in .pi/.

Security

Extensions execute arbitrary code with full system access. Always review source code before installing via pi install.
