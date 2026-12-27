import * as migration_20261227_093312_initial from './20261227_093312_initial';

export const migrations = [
  {
    up: migration_20261227_093312_initial.up,
    down: migration_20261227_093312_initial.down,
    name: '20261227_093312_initial'
  },
];
