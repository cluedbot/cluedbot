const fs = require('fs');
const path = require('path');
const os = require('os');
const { LEVELS } = require('./defaults');

module.exports = function level(newLevel) {
  const profilePath = path.join(os.homedir(), '.cluedbot', 'profile.json');

  if (!fs.existsSync(profilePath)) {
    console.log('\n  CluedBot is not installed. Run `npx cluedbot` to install.\n');
    process.exit(1);
  }

  if (!LEVELS[newLevel]) {
    console.log(`\n  Unknown level: "${newLevel}"`);
    console.log('  Valid levels: training-wheels, two-wheels, wheelies\n');
    process.exit(1);
  }

  const profile = JSON.parse(fs.readFileSync(profilePath, 'utf8'));
  profile.level = newLevel;
  profile.updatedAt = new Date().toISOString();
  fs.writeFileSync(profilePath, JSON.stringify(profile, null, 2) + '\n');

  console.log(`\n  Level set to: ${LEVELS[newLevel].name}`);
  console.log(`  ${LEVELS[newLevel].description}\n`);
};
