import * as migration_20261227_093312_initial from './20261227_093312_initial';
import * as migration_20261227_154656_add_feature_icon from './20261227_154656_add_feature_icon';
import * as migration_20261227_170100_migrate_feature_icon_to_json from './20261227_170100_migrate_feature_icon_to_json';
import * as migration_20261228_093009_sync_schema from './20261228_093009_sync_schema';
import * as migration_20261228_094254_cms_frontend_content from './20261228_094254_cms_frontend_content';
import * as migration_20261228_094827_standings_description from './20261228_094827_standings_description';
import * as migration_20261228_095118_event_details from './20261228_095118_event_details';
import * as migration_20261228_101801_team_view_labels from './20261228_101801_team_view_labels';
import * as migration_20261228_102915_footer_social_links from './20261228_102915_footer_social_links';

export const migrations = [
  {
    up: migration_20261227_093312_initial.up,
    down: migration_20261227_093312_initial.down,
    name: '20261227_093312_initial',
  },
  {
    up: migration_20261227_154656_add_feature_icon.up,
    down: migration_20261227_154656_add_feature_icon.down,
    name: '20261227_154656_add_feature_icon',
  },
  {
    up: migration_20261227_170100_migrate_feature_icon_to_json.up,
    down: migration_20261227_170100_migrate_feature_icon_to_json.down,
    name: '20261227_170100_migrate_feature_icon_to_json',
  },
  {
    up: migration_20261228_093009_sync_schema.up,
    down: migration_20261228_093009_sync_schema.down,
    name: '20261228_093009_sync_schema',
  },
  {
    up: migration_20261228_094254_cms_frontend_content.up,
    down: migration_20261228_094254_cms_frontend_content.down,
    name: '20261228_094254_cms_frontend_content',
  },
  {
    up: migration_20261228_094827_standings_description.up,
    down: migration_20261228_094827_standings_description.down,
    name: '20261228_094827_standings_description',
  },
  {
    up: migration_20261228_095118_event_details.up,
    down: migration_20261228_095118_event_details.down,
    name: '20261228_095118_event_details',
  },
  {
    up: migration_20261228_101801_team_view_labels.up,
    down: migration_20261228_101801_team_view_labels.down,
    name: '20261228_101801_team_view_labels',
  },
  {
    up: migration_20261228_102915_footer_social_links.up,
    down: migration_20261228_102915_footer_social_links.down,
    name: '20261228_102915_footer_social_links'
  },
];
