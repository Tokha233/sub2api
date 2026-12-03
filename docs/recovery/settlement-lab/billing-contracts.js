async () => {
  const bonus = await import('/assets/rechargeBonus-BAzxu9fW.js');
  const currency = await import('/assets/currency-DpW1WrYL.js');
  const {u:usePaymentStore} = await import('/assets/payment-Cn_Btamo.js');
  const {p:paymentApi} = await import('/assets/payment-8kxkFfNf.js');
  const store = usePaymentStore();
  const result = {quotes: [], formats: [], editedTiers: [], boundaries: [], rates: []};
  const tiers = [{min_amount:10,bonus_percent:10},{min_amount:20,bonus_percent:25}];
  for (const mode of ['bonus','discount']) for (const digits of [0,2,3]) {
    for (const amount of [0, 0.01, 9.99, 10, 19.99, 20, 123.455]) {
      result.quotes.push(bonus.q(tiers,amount,{mode,multiplier:1.25,currencyDigits:digits}));
    }
  }
  for (const raw of [[],tiers,[...tiers, tiers[0]], [{min_amount:'10',bonus_percent:'4.25'},null], [{min_amount:-1,bonus_percent:1001}]]) {
    result.editedTiers.push([bonus.n(raw),bonus.s(raw),bonus.g(bonus.n(raw))]);
  }
  const draft = [...tiers, tiers[0]];
  result.duplicate = [0,1,2].map(i=>bonus.e(draft,i));
  for (const v of [-1,0,0.01,0.001,99.99,100,1000,1001]) {
    result.boundaries.push([v,bonus.i(v),bonus.d(v,'bonus'),bonus.d(v,'discount'),bonus.f(v)]);
  }
  result.constants=[bonus.M,bonus.c,currency.D];
  result.modes=['','BONUS',' Discount ','unknown'].map(v=>bonus.b(v));
  result.rates=[0.140845,0.5,1,3.14159265,-1].map(v=>bonus.a(v));
  for (const c of [null,'cny','USD','hkd','JPY','KWD','invalid']) {
    for (const locale of ['en-US','zh-CN']) result.formats.push([c,locale,currency.n(c),currency.c(c),currency.f(123.455,c,locale)]);
  }
  const [first,second]=await Promise.all([store.fetchConfig(true),store.fetchConfig(true)]);
  const cached=await store.fetchConfig();
  const plans=await store.fetchPlans();
  result.store={shared:first===second && second===cached,loaded:store.configLoaded,loading:store.configLoading,plans:plans.map(o=>[o.name.replace(/settle\w+/g,'fixture'),o.price,o.validity_unit]),apiMethods:Object.keys(paymentApi).sort()};
  return result;
}
