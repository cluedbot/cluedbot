const fs = require('fs');
const path = require('path');
const os = require('os');
const readline = require('readline');

module.exports = async function uninstall() {
  const home = os.homedir();
  const claudeDir = path.join(home, '.claude');
  const cluedBotDir = path.join(home, '.cluedbot');

  console.log('\n  Uninstalling CluedBot...\n');

  // Step 1: Remove CluedBot section from CLAUDE.md
  const claudeMdPath = path.join(claudeDir, 'CLAUDE.md');
  if (fs.existsSync(claudeMdPath)) {
    const content = fs.readFileSync(claudeMdPath, 'utf8');
    if (content.includes('<!-- CLUEDBOT:START -->')) {
      const cleaned = content.replace(
        /\n?<!-- CLUEDBOT:START -->[\s\S]*?<!-- CLUEDBOT:END -->\n?/,
        ''
      );
      if (cleaned.trim() === '') {
        fs.unlinkSync(claudeMdPath);
        console.log('  Removed ~/.claude/CLAUDE.md (was empty after cleanup)');
      } else {
        fs.writeFileSync(claudeMdPath, cleaned);
        console.log('  Removed CluedBot section from ~/.claude/CLAUDE.md');
      }
    }
  }

  // Step 2: Remove CluedBot hooks from settings.json
  const settingsPath = path.join(claudeDir, 'settings.json');
  if (fs.existsSync(settingsPath)) {
    try {
      const settings = JSON.parse(fs.readFileSync(settingsPath, 'utf8'));
      let modified = false;

      if (settings.hooks) {
        for (const [event, hooks] of Object.entries(settings.hooks)) {
          if (Array.isArray(hooks)) {
            const filtered = hooks.filter(
              (h) => !h.hooks || !h.hooks.some((sub) => sub.command && sub.command.includes('.cluedbot/hooks/'))
            );
            if (filtered.length !== hooks.length) {
              settings.hooks[event] = filtered;
              modified = true;
            }
            // Remove empty arrays
            if (settings.hooks[event].length === 0) {
              delete settings.hooks[event];
            }
          }
        }
        // Remove empty hooks object
        if (Object.keys(settings.hooks).length === 0) {
          delete settings.hooks;
        }
      }

      if (modified) {
        fs.writeFileSync(settingsPath, JSON.stringify(settings, null, 2) + '\n');
        console.log('  Removed CluedBot hooks from ~/.claude/settings.json');
      }
    } catch (e) {
      console.error('  Warning: Could not parse settings.json, skipping hook removal');
    }
  }

  // Step 3: Ask about learning data
  if (fs.existsSync(cluedBotDir)) {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    const answer = await new Promise((resolve) => {
      rl.question('  Keep your learning data (~/.cluedbot/)? [Y/n] ', resolve);
    });
    rl.close();

    if (answer.toLowerCase() === 'n') {
      fs.rmSync(cluedBotDir, { recursive: true, force: true });
      console.log('  Deleted ~/.cluedbot/');
    } else {
      console.log('  Kept ~/.cluedbot/ — your learning data is safe');
    }
  }

  console.log('\n  CluedBot uninstalled. Happy building!\n');
};
