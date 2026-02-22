const fs = require('fs');
const path = require('path');
const os = require('os');

module.exports = function install() {
  const home = os.homedir();
  const claudeDir = path.join(home, '.claude');
  const cluedBotDir = path.join(home, '.cluedbot');
  const hooksDir = path.join(cluedBotDir, 'hooks');

  // Step 1: Verify Claude Code exists
  if (!fs.existsSync(claudeDir)) {
    console.error('\n  Claude Code not found! Expected ~/.claude/ to exist.');
    console.error('  Install Claude Code first: https://claude.ai/download\n');
    process.exit(1);
  }

  // Check if already installed
  if (fs.existsSync(cluedBotDir) && fs.existsSync(path.join(cluedBotDir, 'profile.json'))) {
    console.log('\n  CluedBot is already installed!');
    console.log('  Run `cluedbot status` to see your progress.');
    console.log('  Run `cluedbot uninstall` first if you want to reinstall.\n');
    return;
  }

  console.log('\n  Installing CluedBot...\n');

  // Step 2: Create ~/.cluedbot/ directory
  fs.mkdirSync(hooksDir, { recursive: true });

  // Create initial profile
  const { createInitialProfile } = require('./defaults');
  fs.writeFileSync(
    path.join(cluedBotDir, 'profile.json'),
    JSON.stringify(createInitialProfile(), null, 2) + '\n'
  );

  // Create empty log
  fs.writeFileSync(path.join(cluedBotDir, 'log.jsonl'), '');

  // Copy hook scripts
  const templatesDir = path.join(__dirname, '..', 'templates');
  for (const script of ['track-concepts.sh', 'session-summary.sh']) {
    const src = path.join(templatesDir, script);
    const dest = path.join(hooksDir, script);
    fs.copyFileSync(src, dest);
    fs.chmodSync(dest, 0o755);
  }

  console.log('  Created ~/.cluedbot/ with profile and hooks');

  // Step 3: Merge hooks into ~/.claude/settings.json
  const settingsPath = path.join(claudeDir, 'settings.json');
  let settings = {};
  if (fs.existsSync(settingsPath)) {
    try {
      settings = JSON.parse(fs.readFileSync(settingsPath, 'utf8'));
    } catch (e) {
      console.error('  Warning: Could not parse existing settings.json, backing up and creating new one');
      fs.copyFileSync(settingsPath, settingsPath + '.cluedbot-backup');
    }
  }

  if (!settings.hooks) settings.hooks = {};

  // Add PostToolUse hook (match Claude Code's nested format)
  if (!settings.hooks.PostToolUse) settings.hooks.PostToolUse = [];
  const postToolHookExists = settings.hooks.PostToolUse.some(
    (h) => h.hooks && h.hooks.some((sub) => sub.command && sub.command.includes('.cluedbot/hooks/track-concepts.sh'))
  );
  if (!postToolHookExists) {
    settings.hooks.PostToolUse.push({
      matcher: 'Write|Edit|Bash',
      hooks: [
        {
          type: 'command',
          command: path.join(home, '.cluedbot/hooks/track-concepts.sh'),
        },
      ],
    });
  }

  // Add Stop hook
  if (!settings.hooks.Stop) settings.hooks.Stop = [];
  const stopHookExists = settings.hooks.Stop.some(
    (h) => h.hooks && h.hooks.some((sub) => sub.command && sub.command.includes('.cluedbot/hooks/session-summary.sh'))
  );
  if (!stopHookExists) {
    settings.hooks.Stop.push({
      matcher: '*',
      hooks: [
        {
          type: 'command',
          command: path.join(home, '.cluedbot/hooks/session-summary.sh'),
        },
      ],
    });
  }

  fs.writeFileSync(settingsPath, JSON.stringify(settings, null, 2) + '\n');
  console.log('  Merged hooks into ~/.claude/settings.json');

  // Step 4: Create/append CLAUDE.md
  const claudeMdPath = path.join(claudeDir, 'CLAUDE.md');
  const templateMd = fs.readFileSync(path.join(templatesDir, 'CLAUDE.md'), 'utf8');
  const wrappedMd = `\n<!-- CLUEDBOT:START -->\n${templateMd}\n<!-- CLUEDBOT:END -->\n`;

  if (fs.existsSync(claudeMdPath)) {
    const existing = fs.readFileSync(claudeMdPath, 'utf8');
    if (existing.includes('<!-- CLUEDBOT:START -->')) {
      // Replace existing CluedBot section
      const replaced = existing.replace(
        /\n?<!-- CLUEDBOT:START -->[\s\S]*?<!-- CLUEDBOT:END -->\n?/,
        wrappedMd
      );
      fs.writeFileSync(claudeMdPath, replaced);
    } else {
      fs.appendFileSync(claudeMdPath, wrappedMd);
    }
  } else {
    fs.writeFileSync(claudeMdPath, wrappedMd);
  }
  console.log('  Added teaching instructions to ~/.claude/CLAUDE.md');

  // Step 5: Print success
  console.log(`
  CluedBot installed successfully!

  What happens now:
  - Claude Code will explain what it's doing as it works
  - Your learning is tracked in ~/.cluedbot/profile.json
  - You start at "Training Wheels" level with full explanations

  Commands:
    cluedbot status       See your learning dashboard
    cluedbot level <lvl>  Change level (training-wheels, two-wheels, wheelies)
    cluedbot uninstall    Remove CluedBot

  Start a Claude Code session and build something — Claude will teach as it goes!
`);
};
