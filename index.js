#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

// ─── Colors (no dependencies) ───────────────────────────────────────────────

const c = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  white: '\x1b[37m',
};

// ─── Stack definitions ──────────────────────────────────────────────────────

const STACKS = {
  nextjs: {
    label: 'Next.js (React + TypeScript)',
    commands: {
      dev: 'npm run dev',
      build: 'npm run build',
      test: 'npm test',
      lint: 'npm run lint',
    },
    style: [
      'Use TypeScript strict mode',
      'Prefer named exports over default exports',
      'Use server components by default, add "use client" only when needed',
      'Colocate components with their pages when possible',
    ],
    architecture: {
      'app/': 'App router pages and layouts',
      'components/': 'Reusable React components',
      'lib/': 'Utilities, helpers, and shared logic',
      'public/': 'Static assets',
    },
    permissions: [
      'Bash(npm run dev)',
      'Bash(npm run build)',
      'Bash(npm run lint)',
      'Bash(npm test)',
      'Bash(npx *)',
    ],
    hooks: {
      lint: 'npm run lint --silent 2>/dev/null || true',
    },
    skills: ['impeccable'],
  },
  react: {
    label: 'React (Vite + TypeScript)',
    commands: {
      dev: 'npm run dev',
      build: 'npm run build',
      test: 'npm test',
      lint: 'npm run lint',
    },
    style: [
      'Use TypeScript strict mode',
      'Prefer named exports over default exports',
      'Use functional components with hooks',
      'Keep components small and focused',
    ],
    architecture: {
      'src/components/': 'Reusable UI components',
      'src/hooks/': 'Custom React hooks',
      'src/lib/': 'Utilities and helpers',
      'src/pages/': 'Page-level components',
    },
    permissions: [
      'Bash(npm run dev)',
      'Bash(npm run build)',
      'Bash(npm run lint)',
      'Bash(npm test)',
      'Bash(npx *)',
    ],
    hooks: {
      lint: 'npm run lint --silent 2>/dev/null || true',
    },
    skills: ['impeccable'],
  },
  node: {
    label: 'Node.js (Express / API)',
    commands: {
      dev: 'npm run dev',
      build: 'npm run build',
      test: 'npm test',
      lint: 'npm run lint',
    },
    style: [
      'Use TypeScript or JSDoc for type safety',
      'Handle errors with try/catch, never swallow errors silently',
      'Use environment variables for configuration, never hardcode secrets',
      'Validate all external input at API boundaries',
    ],
    architecture: {
      'src/routes/': 'API route handlers',
      'src/middleware/': 'Express middleware',
      'src/services/': 'Business logic',
      'src/lib/': 'Utilities and helpers',
    },
    permissions: [
      'Bash(npm run dev)',
      'Bash(npm run build)',
      'Bash(npm run lint)',
      'Bash(npm test)',
      'Bash(npx *)',
    ],
    hooks: {
      lint: 'npm run lint --silent 2>/dev/null || true',
    },
    skills: [],
  },
  python: {
    label: 'Python (Django / FastAPI / Flask)',
    commands: {
      dev: 'python manage.py runserver',
      test: 'pytest',
      lint: 'ruff check .',
    },
    style: [
      'Follow PEP 8 conventions',
      'Use type hints on all function signatures',
      'Prefer f-strings over .format() or % formatting',
      'Write docstrings for public functions and classes',
    ],
    architecture: {
      'app/': 'Application code',
      'tests/': 'Test files',
      'migrations/': 'Database migrations',
    },
    permissions: [
      'Bash(python *)',
      'Bash(pytest *)',
      'Bash(ruff *)',
      'Bash(pip *)',
    ],
    hooks: {
      lint: 'ruff check . --silent 2>/dev/null || true',
    },
    skills: [],
  },
  static: {
    label: 'Static site (HTML / CSS / JS)',
    commands: {
      dev: 'npx serve .',
    },
    style: [
      'Use semantic HTML elements',
      'Mobile-first responsive design',
      'Keep CSS organized by component or section',
      'Minimize JavaScript, prefer CSS for animations',
    ],
    architecture: {
      'index.html': 'Main page',
      'css/': 'Stylesheets',
      'js/': 'JavaScript files',
      'assets/': 'Images and static files',
    },
    permissions: [
      'Bash(npx serve *)',
    ],
    hooks: {},
    skills: ['impeccable'],
  },
  other: {
    label: 'Other / Custom',
    commands: {},
    style: [
      'Follow the existing code conventions in this project',
      'Write clear commit messages',
    ],
    architecture: {},
    permissions: [],
    hooks: {},
    skills: [],
  },
};

// ─── Generators ─────────────────────────────────────────────────────────────

function generateClaudeMd(projectName, stack, description) {
  const s = STACKS[stack];
  let md = `# ${projectName}\n\n`;

  if (description) {
    md += `${description}\n\n`;
  }

  // Commands
  if (Object.keys(s.commands).length > 0) {
    md += `## Commands\n\n`;
    for (const [name, cmd] of Object.entries(s.commands)) {
      md += `- \`${cmd}\` — ${name}\n`;
    }
    md += `\n`;
  }

  // Code style
  if (s.style.length > 0) {
    md += `## Code Style\n\n`;
    for (const rule of s.style) {
      md += `- ${rule}\n`;
    }
    md += `\n`;
  }

  // Architecture
  if (Object.keys(s.architecture).length > 0) {
    md += `## Architecture\n\n`;
    for (const [dir, desc] of Object.entries(s.architecture)) {
      md += `- \`${dir}\` — ${desc}\n`;
    }
    md += `\n`;
  }

  // Rules
  md += `## Rules\n\n`;
  md += `- Do not create files unless necessary. Prefer editing existing files.\n`;
  md += `- Do not add features beyond what was asked.\n`;
  md += `- Run tests before marking work as done.\n`;
  md += `- Never commit .env files or secrets.\n`;

  return md;
}

function generateSettings(stack) {
  const s = STACKS[stack];
  const base = ['Read', 'Write', 'Edit', 'Bash(git *)'];
  return {
    permissions: {
      allow: [...base, ...s.permissions],
      deny: ['Bash(rm -rf *)', 'Bash(sudo *)'],
    },
  };
}

function generateHooks(stack) {
  const s = STACKS[stack];
  if (!s.hooks.lint) return null;
  return {
    'post-tool-use': [
      {
        tool: 'Write',
        command: s.hooks.lint,
      },
    ],
  };
}

// ─── Prompt helper ──────────────────────────────────────────────────────────

function createPrompt() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const ask = (question) =>
    new Promise((resolve) => {
      rl.question(question, (answer) => resolve(answer.trim()));
    });

  const choose = async (question, options) => {
    console.log(`\n${c.bold}${question}${c.reset}\n`);
    options.forEach((opt, i) => {
      console.log(`  ${c.cyan}${i + 1}${c.reset}  ${opt.label}`);
    });
    const answer = await ask(`\n  ${c.dim}Enter number (1-${options.length}):${c.reset} `);
    const index = parseInt(answer, 10) - 1;
    if (index >= 0 && index < options.length) return options[index].value;
    return options[0].value;
  };

  return { ask, choose, close: () => rl.close() };
}

// ─── Main ───────────────────────────────────────────────────────────────────

async function main() {
  console.log(`
${c.blue}${c.bold}  claude-code-starter${c.reset}
${c.dim}  Set up Claude Code in your project in seconds.${c.reset}
`);

  const prompt = createPrompt();

  // 1. Project name
  const cwd = path.basename(process.cwd());
  const projectName = (await prompt.ask(
    `${c.bold}  Project name${c.reset} ${c.dim}(${cwd}):${c.reset} `
  )) || cwd;

  // 2. Description
  const description = await prompt.ask(
    `${c.bold}  Short description${c.reset} ${c.dim}(optional):${c.reset} `
  );

  // 3. Stack
  const stackOptions = Object.entries(STACKS).map(([key, val]) => ({
    value: key,
    label: val.label,
  }));
  const stack = await prompt.choose('What stack is this project?', stackOptions);

  // 4. Install skills?
  const s = STACKS[stack];
  let installSkills = false;
  if (s.skills.length > 0) {
    const answer = await prompt.ask(
      `\n${c.bold}  Install recommended skills (${s.skills.join(', ')})?${c.reset} ${c.dim}(Y/n):${c.reset} `
    );
    installSkills = answer.toLowerCase() !== 'n';
  }

  prompt.close();

  // ─── Generate files ──────────────────────────────────────────────────

  console.log(`\n${c.blue}${c.bold}  Generating files...${c.reset}\n`);

  const files = [];

  // CLAUDE.md
  const claudeMd = generateClaudeMd(projectName, stack, description);
  fs.writeFileSync('CLAUDE.md', claudeMd);
  files.push('CLAUDE.md');
  console.log(`  ${c.green}+${c.reset} CLAUDE.md`);

  // .claude/settings.json
  const settingsDir = path.join('.claude');
  if (!fs.existsSync(settingsDir)) fs.mkdirSync(settingsDir, { recursive: true });
  const settings = generateSettings(stack);
  fs.writeFileSync(
    path.join(settingsDir, 'settings.json'),
    JSON.stringify(settings, null, 2) + '\n'
  );
  files.push('.claude/settings.json');
  console.log(`  ${c.green}+${c.reset} .claude/settings.json`);

  // .claude/hooks.json
  const hooks = generateHooks(stack);
  if (hooks) {
    fs.writeFileSync(
      path.join(settingsDir, 'hooks.json'),
      JSON.stringify(hooks, null, 2) + '\n'
    );
    files.push('.claude/hooks.json');
    console.log(`  ${c.green}+${c.reset} .claude/hooks.json`);
  }

  // CLAUDE.local.md (gitignored template)
  fs.writeFileSync(
    'CLAUDE.local.md',
    `# Personal preferences (gitignored)\n\n# Add your personal Claude Code preferences here.\n# This file is not committed to git.\n`
  );
  files.push('CLAUDE.local.md');
  console.log(`  ${c.green}+${c.reset} CLAUDE.local.md`);

  // Update .gitignore
  const gitignorePath = '.gitignore';
  const gitignoreEntries = ['CLAUDE.local.md'];
  if (fs.existsSync(gitignorePath)) {
    const existing = fs.readFileSync(gitignorePath, 'utf-8');
    const toAdd = gitignoreEntries.filter((e) => !existing.includes(e));
    if (toAdd.length > 0) {
      fs.appendFileSync(gitignorePath, '\n# Claude Code\n' + toAdd.join('\n') + '\n');
      console.log(`  ${c.yellow}~${c.reset} .gitignore (updated)`);
    }
  } else {
    fs.writeFileSync(gitignorePath, '# Claude Code\n' + gitignoreEntries.join('\n') + '\n');
    console.log(`  ${c.green}+${c.reset} .gitignore`);
  }

  // ─── Install skills ──────────────────────────────────────────────────

  if (installSkills && s.skills.length > 0) {
    console.log(`\n${c.blue}${c.bold}  Installing skills...${c.reset}\n`);
    const { execSync } = require('child_process');
    for (const skill of s.skills) {
      try {
        console.log(`  ${c.dim}Installing ${skill}...${c.reset}`);
        execSync(`npx ${skill} skills install --yes 2>/dev/null`, {
          stdio: 'ignore',
          timeout: 60000,
        });
        console.log(`  ${c.green}+${c.reset} ${skill}`);
      } catch {
        console.log(`  ${c.yellow}!${c.reset} ${skill} (install manually: npx ${skill} skills install)`);
      }
    }
  }

  // ─── Done ────────────────────────────────────────────────────────────

  console.log(`
${c.green}${c.bold}  Done!${c.reset} Claude Code is configured for ${c.cyan}${projectName}${c.reset}.

${c.dim}  Files created:${c.reset}
${files.map((f) => `    ${f}`).join('\n')}

${c.dim}  Next steps:${c.reset}
    1. Review ${c.cyan}CLAUDE.md${c.reset} and adjust to your project
    2. Add personal preferences to ${c.cyan}CLAUDE.local.md${c.reset}
    3. Run ${c.cyan}claude${c.reset} and start building

${c.dim}  Tip: Commit CLAUDE.md so your whole team gets the same Claude behavior.${c.reset}
`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
