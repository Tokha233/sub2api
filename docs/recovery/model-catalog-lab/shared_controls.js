async () => {
  const vue = await import('/assets/vendor-vue-mZacBF33.js')
  const { i: i18n } = await import('/assets/index-BTWvRt85.js')
  const { a: Toolbar } = await import('/assets/ResourcePageToolbar.vue_vue_type_script_setup_true_lang-DFIt31wZ.js')
  const element = document.createElement('section')
  element.id = 'toolbar-example'
  document.body.prepend(element)
  const props = vue.p({ title: 'Fixture catalog', description: 'Shared toolbar', visibleCount: 2, totalCount: 5 })
  const values = []
  const app = vue.an({
    render: () => vue.h(Toolbar, {
      ...props,
      'onUpdate:modelValue': value => { values.push(value); props.modelValue = value },
    }, { actions: () => vue.h('button', 'Action slot') })
  })
  app.use(i18n)
  app.mount(element)
  window.catalogToolbar = {
    values,
    async update(changes) { Object.assign(props, changes); await vue.n() },
    close() { app.unmount(); element.remove() }
  }
}
