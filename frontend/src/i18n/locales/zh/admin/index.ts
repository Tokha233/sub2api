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
      currentResults: '当前结果',
      selected: '已选中',
      tip: '提示',
      selectBeforeBatch: '批量操作前请先选择记录',
    },
  },
  ...ops,
  ...settings,
  ...audit,
  ...promptAudit,
  ...plugins,
}
