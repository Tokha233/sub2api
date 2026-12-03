async options => {
  const vue = await import('/assets/vendor-vue-mZacBF33.js')
  const { i: i18n } = await import('/assets/index-BTWvRt85.js')
  const { a: ModelDistributionChart, _: UserBreakdownSubTable } =
    await import('/assets/ModelDistributionChart.vue_vue_type_script_setup_true_lang-A7QzygIc.js')
  if (window.modelExample) window.modelExample.unmount()
  const element = document.createElement('section')
  element.id = 'model-example'
  Object.assign(element.style, {position:'fixed', top:'72px', left:'20%', width:'65%', background:'white', zIndex:'10000'})
  document.body.prepend(element)
  const props = vue.p(options.props)
  const clicks = []
  const component = options.detail ? UserBreakdownSubTable : ModelDistributionChart
  const mini = vue.an({render: () => vue.h(component, {
    ...props,
    'onRanking-click': row => clicks.push(row),
    'onUpdate:metric': metric => { props.metric = metric },
    'onUpdate:source': source => { props.source = source },
  })})
  mini.use(i18n)
  mini.mount(element)
  window.modelExample = {
    clicks,
    unmount() { mini.unmount(); element.remove() },
    async update(changes) {
      Object.assign(props, changes)
      await vue.n()
    },
  }
}
