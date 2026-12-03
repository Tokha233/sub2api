async () => {
  const {an: createApp, h} = await import('/assets/vendor-vue-mZacBF33.js');
  const {L: Spinner} = await import('/assets/LoadingSpinner-QBNI-TwV.js');
  const parent = document.querySelector('#app').__vue_app__;
  const cases = [{}];
  for (const size of ['sm','md','lg','xl'])
    for (const color of ['primary','secondary','white','gray']) cases.push({size,color});
  const el = document.body.appendChild(document.createElement('div'));
  const app = createApp({render: () => h('section', cases.map(props => h(Spinner, props)))});
  Object.assign(app._context.provides,parent._context.provides);
  app.__VUE_I18N_SYMBOL__ = parent.__VUE_I18N_SYMBOL__;
  try {
    app.mount(el);
    return Array.from(el.firstChild.children,(node,i) => {
      const style = getComputedStyle(node);
      return {props:cases[i],class:node.className,role:node.getAttribute('role'),
        accessibleName:node.getAttribute('aria-label'),text:node.textContent,
        width:style.width,border:style.borderRightColor,animation:style.animationName,duration:style.animationDuration};
    });
  } finally { app.unmount(); el.remove(); }
}

