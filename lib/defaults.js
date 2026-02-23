const LEVELS = {
  'training-wheels': {
    name: 'Training Wheels',
    description: 'Full explanations with analogies, comprehension checks every 3-4 actions',
    threshold: 0,
  },
  'two-wheels': {
    name: 'Two Wheels',
    description: 'Brief explanations for known concepts, detailed for new ones',
    threshold: 0.6,
  },
  'wheelies': {
    name: 'Wheelies',
    description: 'Only explain new/complex concepts, nudge you to try things yourself',
    threshold: 0.8,
  },
};

const CONCEPT_STATUSES = ['new', 'seen', 'understood', 'mastered'];

const CONCEPT_CATALOG = [
  // Files & Terminal
  'files', 'folders', 'terminal-commands', 'file-paths', 'permissions', 'environment-variables',
  // Git
  'git-basics', 'git-branches', 'git-commits', 'git-merge', 'pull-requests',
  // Web Fundamentals
  'html', 'css', 'javascript', 'dom', 'http-requests', 'json', 'apis',
  // React & Frontend
  'react-components', 'jsx', 'props', 'state', 'hooks', 'event-handling', 'conditional-rendering',
  // Backend
  'api-routes', 'server', 'database', 'schemas', 'sql', 'orm', 'middleware', 'authentication',
  // Package Management
  'npm', 'package-json', 'dependencies', 'node-modules',
  // DevOps & Tooling
  'ci-cd', 'docker', 'deployment', 'testing', 'linting', 'typescript',
  // Advanced
  'oauth', 'graphql', 'websockets', 'caching', 'security', 'performance',
];

function createInitialProfile() {
  const concepts = {};
  for (const concept of CONCEPT_CATALOG) {
    concepts[concept] = 'new';
  }
  return {
    level: 'training-wheels',
    sessions: 0,
    intake: null,
    concepts,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

module.exports = { LEVELS, CONCEPT_STATUSES, CONCEPT_CATALOG, createInitialProfile };
