export async function loadStripe(key) {
  if (key !== 'offline-publishable-fixture') throw new Error('invalid fixture');
  window.checkoutSDK.push({name:'load'});
  return {
    elements({clientSecret,appearance}) {
      if (clientSecret !== 'fixture-only') throw new Error('snapshot mismatch');
      window.checkoutSDK.push({name:'elements',appearance});
      return {create(type,options) {
        window.checkoutSDK.push({name:'create',type,options});
        return {mount(target){window.checkoutSDK.push({name:'mount',target});},on(event,fn){if(event==='ready')fn();}};
      }};
    },
    async confirmPayment({confirmParams,redirect}) {
      window.checkoutSDK.push({name:'confirm',confirmParams,redirect});
      return {error:{message:'Offline fixture completed'}};
    },
  };
}
