#!/usr/bin/env node

const { program } = require('commander');
const { scanProject } = require('../src/index'); // make sure the path is correct

program
  .name('smart-dep-advisor')
  .description('Scan project dependencies and suggest updates')
  .argument('Users/lulithailemariam/Desktop/Lulit/AI-project/dependency-update-advisory', 'Path to project')
  .action((projectPath) => {
    scanProject(projectPath);
  });

program.parse();
