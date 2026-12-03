async () => {
  const f = await import('/assets/paymentFlow-cys_N5rS.js');
  const c = await import('/assets/providerConfig-BWfFz-Jk.js');
  const u = await import('/assets/paymentUx-BjBNTsPX.js');
  const output = {};
  const methods = ['alipay','alipay_direct','wxpay','wxpay_direct','stripe','airwallex',' custom ',''];
  output.methodAliases = methods.map(m => [m,f.n(m),u.n(m),u.p(m),c.i(m),c.a(m)]);
  output.visibleMethods = f.g({wxpay_direct:{min:4},wxpay:{min:2},' custom ':{min:1},' ':{min:3}});
  output.payloads = [];output.errors = [];
  for(const paymentType of methods.slice(0,7)) for(const isMobile of [true,false]) for(const isWechatBrowser of [true,false]) {
    output.payloads.push(f.b({amount:29.95,paymentType,orderType:'subscription',planId:7,origin:location.origin+'///',isMobile,isWechatBrowser,forceQRCode:true,mobilePrecreateDeepLink:false}));
    for(const err of [{reason:'NO_AVAILABLE_INSTANCE'},new Error('get_brand_wcpay_request:fail'),new Error('weixinjsbridge is unavailable'),{reason:'PAYMENT_GATEWAY_ERROR'}]) {
      output.errors.push(u.d(err,{paymentMethod:paymentType,isMobile,isWechatBrowser}));
    }
  }
  output.toasts=[u.b('Payment failed','Try later'),u.b('Payment failed','')];
  const now=1800000000000, base={order_id:11,amount:12.5,pay_amount:12.35,out_trade_no:'local-order',expires_at:'2028-01-01T00:00:00Z'};
  const variants=[{}, {qr_code:'local-qr'}, {pay_url:'/checkout'}, {qr_code:'local-qr',pay_url:'/checkout',payment_mode:'popup'}, {qr_code:'local-qr',alipay_mobile_precreate_deep_link:true}, {result_type:'oauth_required',oauth:{authorize_url:'/local-callback'}},{result_type:'jsapi_ready',jsapi:{package:'local-package'}},{client_secret:'fixture-only',intent_id:'fixture-intent'}];
  output.decisions=[];
  for(const visibleMethod of ['alipay','wxpay','airwallex','stripe']) for(const isMobile of [true,false]) for(const v of variants){
    const args={visibleMethod,isMobile,isWechatBrowser:isMobile,forceQRCode:false,mobilePrecreateDeepLink:true,orderType:'balance',now,stripePopupUrl:'/local-popup',stripeRouteUrl:'/local-stripe',airwallexRouteUrl:'/local-airwallex'};
    output.decisions.push(f.d({...base,...v},args));
  }
  const snap=output.decisions[0].recovery;
  f.w(sessionStorage,snap,'contract-fixture');
  const raw=sessionStorage.getItem('contract-fixture');
  output.snapshots=[f.r(raw,{now}),f.r(raw,{now:Date.parse(base.expires_at)}),f.r(raw,{now,resumeToken:'other'}),f.r('bad'),f.r(JSON.stringify({...snap,amount:'12'}))];
  f.c(sessionStorage,'contract-fixture');output.cleared=sessionStorage.getItem('contract-fixture')===null;
  output.config={...Object.fromEntries(['M','P','S','W','b','c','e','f','h'].map(k=>[k,c[k]])),available:['stripe','airwallex','easypay','wxpay','missing'].map(k=>c.d(k,[{value:'wxpay',label:'WeChat fixture'}],'Return')),popup:c.g(),origins:['','bad','https://checkout.example.test/back','https://checkout.example.test/other'].map(s=>c.j(s,'/back'))};
  output.customMethods=['','[]','{','[{"type":" test ","upstreamType":" bank ","displayName":" label "},null,{}]'].map(s=>{const a=c.p(s);return [a,c.s(a)]});
  return output;
}
