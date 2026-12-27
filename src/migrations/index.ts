import * as migration_20261227_093312_initial from './20261227_093312_initial';
import * as migration_20261227_154656_add_feature_icon from './20261227_154656_add_feature_icon';

export const migrations = [
  {
    up: migration_20261227_093312_initial.up,
    down: migration_20261227_093312_initial.down,
    name: '20261227_093312_initial',
  },
  {
    up: migration_20261227_154656_add_feature_icon.up,
    down: migration_20261227_154656_add_feature_icon.down,
    name: '20261227_154656_add_feature_icon'
  },
];
