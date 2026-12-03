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
  adminPages: {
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
