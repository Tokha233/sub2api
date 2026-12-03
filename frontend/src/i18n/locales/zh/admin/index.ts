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
    title: 'GPT模型映射',
    create: '新建映射',
    edit: '编辑映射',
    downstreamPrefix: '下游模型前缀',
    upstreamModel: '上游模型',
    accountType: '账号类型',
    effort: '推理强度',
    deleteTitle: '删除映射',
    deleteConfirm: '确定要删除前缀为 {prefix} 的映射吗？',
  },
  adminPages: {
    modelMappings: {
      title: 'GPT 模型映射',
      searchPlaceholder: '搜索下游模型、上游模型或账号类型',
      pageDescription: '平台统一路由目录；管理员可以维护映射规则。',
    },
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
