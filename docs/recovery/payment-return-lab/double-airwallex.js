export const i = { async init(options) {
  window.checkoutSDK.push({ name: 'init', options });
  return { payments: { redirectToCheckout(input) {
    const { client_secret, intent_id, ...options } = input;
    if (client_secret !== 'fixture-only' || intent_id !== 'fixture-intent') throw new Error('snapshot mismatch');
    window.checkoutSDK.push({ name: 'redirect', options });
  } } };
} };
