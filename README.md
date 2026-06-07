# claude-code-starter

> Set up Claude Code in any project in seconds.

One command. No dependencies. Generates everything you need to start using Claude Code effectively.

## What it does

```
npx claude-code-starter
```

Asks 3 questions, then generates:

| File | Purpose |
|---|---|
| `CLAUDE.md` | Project context: commands, code style, architecture |
| `.claude/settings.json` | Permissions: what Claude can and can't run |
| `.claude/hooks.json` | Auto-lint after file writes |
| `CLAUDE.local.md` | Personal preferences (gitignored) |

Plus optionally installs recommended skills for your stack.

## Supported Stacks

- **Next.js** (React + TypeScript)
- **React** (Vite + TypeScript)
- **Node.js** (Express / API)
- **Python** (Django / FastAPI / Flask)
- **Static site** (HTML / CSS / JS)
- **Other / Custom**

## Example

```
$ npx claude-code-starter

  claude-code-starter
  Set up Claude Code in your project in seconds.

  Project name (my-app): my-saas
  Short description (optional): A project management SaaS
  
  What stack is this project?

    1  Next.js (React + TypeScript)
    2  React (Vite + TypeScript)
    3  Node.js (Express / API)
    4  Python (Django / FastAPI / Flask)
    5  Static site (HTML / CSS / JS)
    6  Other / Custom

    Enter number (1-6): 1

  Install recommended skills (impeccable)? (Y/n): y

  Generating files...

  + CLAUDE.md
  + .claude/settings.json
  + .claude/hooks.json
  + CLAUDE.local.md
  ~ .gitignore (updated)

  Installing skills...

  + impeccable

  Done! Claude Code is configured for my-saas.
```

## Generated CLAUDE.md

The generated `CLAUDE.md` includes:

- **Commands**: dev, build, test, lint commands for your stack
- **Code Style**: Stack-specific conventions (TypeScript strict, PEP 8, etc.)
- **Architecture**: Folder structure with descriptions
- **Rules**: Sensible defaults (no unnecessary files, run tests, no secrets)

## Customization

After running the starter, edit the generated files:

- **CLAUDE.md**: Add project-specific rules, API conventions, deployment notes
- **CLAUDE.local.md**: Add personal preferences (not committed to git)
- **.claude/settings.json**: Adjust permissions for your workflow

## Zero Dependencies

This tool uses only Node.js built-in modules. No `node_modules`, no install time.

```
$ du -sh node_modules
node_modules: does not exist
```

## Contributing

PRs welcome. Keep it simple: zero dependencies, one file, works everywhere.

## Related

- [awesome-claude-code](https://github.com/mostapha-ai/awesome-claude-code) - Curated list of Claude Code resources

## License

MIT
