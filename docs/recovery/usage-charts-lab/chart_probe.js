async () => {
  const { C: Chart } = await import('/assets/vendor-chart-Epv1-fSD.js')
  const vue = await import('/assets/vendor-vue-mZacBF33.js')
  const { i: i18n } = await import('/assets/index-BTWvRt85.js')
  const { _: trend } = await import('/assets/TokenUsageTrend.vue_vue_type_script_setup_true_lang-f-dJzewU.js')
  const { _: endpoint, f: tokens, a: multiplier } = await import('/assets/EndpointDistributionChart.vue_vue_type_script_setup_true_lang-Ca82HStm.js')
  const { L: locale, u: useTheme } = await import('/assets/useTheme-1yewvvvG.js')
  const { h: hasInclusiveCost } = await import('/assets/usageCosts-BmMZdH4W.js')
  const theme = useTheme()
  const delay = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  const chart = canvas => Chart.getChart(canvas)
  function capture(canvas) {
    const instance = chart(canvas)
    const { callbacks } = instance.options.plugins.tooltip
    const labels = instance.data.labels
    const datasets = instance.data.datasets
    const axis = instance.options.scales
    const state = {
      labels, type: instance.config.type,
      values: datasets.map(d => d.data), names: datasets.map(d => d.label ?? ''),
      labelsOnHover: datasets.map(dataset => dataset.data.map((raw, dataIndex) =>
        callbacks.label({ dataset, raw, dataIndex, label: labels[dataIndex] }))),
    }
    if (state.type === 'line') {
      state.footers = labels.map((_,dataIndex) => callbacks.footer([{dataIndex}]))
      state.noFooter = [callbacks.footer([]), callbacks.footer([{dataIndex:100}])]
      state.textColor = axis.x.ticks.color
      state.gridColor = axis.x.grid.color
      state.ticks = [999, 1000, 1e6, 1e9].map(v => axis.y.ticks.callback(v))
      state.axis = [axis.yPercent.min,axis.yPercent.max,axis.yPercent.ticks.callback(75)]
    }
    return state
  }
  function position(canvas, label) {
    const instance = chart(canvas)
    const index = instance.data.labels.indexOf(label)
    if (index === -1) throw Error('Missing chart label')
    const point = instance.getDatasetMeta(0).data[index].getCenterPoint(true)
    const box = canvas.getBoundingClientRect()
    return [point.x * box.width/instance.width, point.y * box.height/instance.height]
  }
  let host, mini
  const props = vue.p({})
  function mount(kind, options) {
    if (mini) mini.unmount()
    if (host) host.remove()
    host = document.createElement('section')
    host.id = 'chart-fixture'
    Object.assign(host.style, {position:'fixed', top:'80px', left:'20%', width:'65%', background:'white', zIndex:'10000'})
    document.body.prepend(host)
    Object.keys(props).forEach(k => delete props[k])
    Object.assign(props, options)
    const component = {trend,endpoint,locale}[kind]
    mini = vue.an({render: () => vue.h(component, {
      ...props,
      'onUpdate:metric': metric => {props.metric=metric},
      'onUpdate:source': source => {props.source=source},
    })})
    mini.use(i18n)
    mini.mount(host)
  }
  window.chartProbe = {
    capture, position, chart, theme, mount,
    update: async options => {Object.assign(props, options); await vue.n(); await delay()},
    numbers() {
      const inclusives = [undefined, null, false, '2', NaN, Infinity, -Infinity, -1, 0, 2, 2.5]
      return {
        inclusive: inclusives.map(value=>hasInclusiveCost(2, value)),
        changedBase: [null, 0, 100].map(base=>hasInclusiveCost(base, 2, 10)),
        tokens: [undefined, '2', NaN, Infinity, -1, 999, 1000, 1e6].map(tokens),
        multiplier: [0, 0.00001, 0.035, 0.30, 1, 4.56789].map(multiplier),
      }
    },
  }
}
