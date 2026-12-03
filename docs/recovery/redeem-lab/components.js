async () => {
  const { an: createApp, h, r: ref } = await import('/assets/vendor-vue-mZacBF33.js');
  const { _: Badge } = await import('/assets/GroupBadge.vue_vue_type_script_setup_true_lang-BJq8Sd5I.js');
  const { u: useSelection } = await import('/assets/useTableSelection-Da3o4Gym.js');
  const parent = document.querySelector('#app').__vue_app__;
  const platforms = ['anthropic', 'openai', 'antigravity', 'gemini', 'grok', 'kimi', 'zhipu', 'deepseek',
    'minimax', 'opencode_go', 'typesafe', 'command_code', 'cline', 'composite', 'other', ''];
  const variants = [
    { name: 'unlimited', props: { showRate: false } },
    { name: 'default', props: { rateMultiplier: 1.5 } },
    { name: 'custom', props: { rateMultiplier: 1.5, userRateMultiplier: 1.1 } },
    { name: 'subscription', props: { subscriptionType: 'subscription' } },
    { name: 'expired', props: { subscriptionType: 'subscription', daysRemaining: 0 } },
    { name: 'ending', props: { subscriptionType: 'subscription', daysRemaining: 2 } },
    { name: 'month', props: { subscriptionType: 'subscription', daysRemaining: 30 } },
    { name: 'rate-and-peak', props: { subscriptionType: 'subscription', alwaysShowRate: true, rateMultiplier: 2,
      peakRateEnabled: true, peakStart: '18:00', peakEnd: '22:00', peakRateMultiplier: 3, truncate: false } },
  ];
  const cases = platforms.flatMap(platform => variants.map(({ name, props }) => ({
    id: (platform || 'empty') + '-' + name, props: { ...props, name: '123456789🙂 complete', platform },
  })));
  const host = document.createElement('div');
  document.body.appendChild(host);
  const test = createApp({ render: () => h('div', cases.map(c => h(Badge, { ...c.props, key: c.id }))) });
  Object.assign(test._context.provides, parent._context.provides);
  test.__VUE_I18N_SYMBOL__ = parent.__VUE_I18N_SYMBOL__;
  let badges;
  try {
    test.mount(host);
    badges = Object.fromEntries(Array.from(host.firstElementChild.children, (badge, i) => [
      cases[i].id, { text: badge.textContent.trim(), class: badge.className,
        parts: Array.from(badge.children, el => [el.tagName.toLowerCase(), el.getAttribute('class'), el.getAttribute('title')]) },
    ]));
  } finally {
    test.unmount();
    host.remove();
  }
  const rows = ref([{ id: 1 },{ id: 2 }]);
  const selection = useSelection({ rows, getId: row => row.id });
  const history = {};
  function record(step) {
    history[step] = { ids: selection.selectedIds.value, count: selection.selectedCount.value,
      allVisible: selection.allVisibleSelected.value, first: selection.isSelected(1) };
  }
  record('empty');
  selection.selectVisible(); record('page-one');
  rows.value = [{ id: 3 },{ id: 4 }]; record('page-two');
  selection.select(3); selection.select(3); record('select-twice');
  selection.toggle(4); record('select-all-pages');
  selection.deselect(3); selection.deselect(3); record('deselect-twice');
  selection.toggleVisible(false); record('retain-first-page');
  selection.setSelectedIds([2, 2, 7]); record('replace');
  selection.removeMany([1, 2, 3]); record('remove');
  selection.batchUpdate(draft => { draft.add(1); draft.add(4); draft.delete(7); }); record('batch');
  rows.value = []; record('empty-page');
  selection.clear(); record('clear');
  return { badges, selection: history };
}
