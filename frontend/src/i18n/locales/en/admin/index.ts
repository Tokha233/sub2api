import overview from './overview'
import channels from './channels'
import accounts from './accounts'
import resources from './resources'
import ops from './ops'
import settings from './settings'
import audit from './audit'
import promptAudit from './promptAudit'
import plugins from './plugins'

export default {
  ...overview,
  ...channels,
  ...accounts,
  ...resources,
  modelMappings: {
    title: 'GPT Model Mappings',
    create: 'Create Mapping',
    edit: 'Edit Mapping',
    downstreamPrefix: 'Downstream Prefix',
    upstreamModel: 'Upstream Model',
    accountType: 'Account Type',
    effort: 'Effort',
    deleteTitle: 'Delete Mapping',
    deleteConfirm: 'Delete mapping for prefix {prefix}?',
  },
  adminPages: {
    modelMappings: {
      title: 'GPT model mappings',
      searchPlaceholder: 'Search downstream model, upstream model, or account type',
      pageDescription: 'Platform-wide routing catalog. Administrators can maintain mapping rules.',
    },
    redeem: {
      currentResults: 'Current results',
      selected: 'Selected',
      tip: 'Tip',
      selectBeforeBatch: 'Select records before running batch actions',
    },
  },
  ...ops,
  ...settings,
  ...audit,
  ...promptAudit,
  ...plugins,
}
