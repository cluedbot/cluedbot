const fs = require('fs');
const path = require('path');
const os = require('os');
const readline = require('readline');
const { createInitialProfile } = require('./defaults');

module.exports = async function reset() {
  const cluedBotDir = path.join(os.homedir(), '.cluedbot');
  const profilePath = path.join(cluedBotDir, 'profile.json');
  const logPath = path.join(cluedBotDir, 'log.jsonl');

  if (!fs.existsSync(profilePath)) {
    console.log('\n  CluedBot is not installed. Run `npx cluedbot` to install.\n');
    process.exit(1);
  }

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const answer = await new Promise((resolve) => {
    rl.question('\n  Reset all learning progress? This cannot be undone. [y/N] ', resolve);
  });
  rl.close();

  if (answer.toLowerCase() !== 'y') {
    console.log('  Cancelled.\n');
    return;
  }

  fs.writeFileSync(profilePath, JSON.stringify(createInitialProfile(), null, 2) + '\n');
  fs.writeFileSync(logPath, '');

  console.log('  Learning progress reset. Back to Training Wheels!\n');
};
