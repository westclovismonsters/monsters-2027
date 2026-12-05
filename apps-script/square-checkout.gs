/**
 * West Clovis Monsters app: Tickets & Passes cart -> Square checkout page.
 *
 * The app sends the cart (item names and quantities). Prices are set HERE, not in the app,
 * so nobody can change a price from their phone. Keep PRICES in sync with STORE in js/app.js.
 *
 * Setup (from the Google account that should own it):
 *   1. Project Settings > Script Properties > add
 *        SQUARE_TOKEN    = your Square production access token
 *        SQUARE_LOCATION = your Square location ID
 *      (Square Developer Dashboard > your app > Production > Credentials / Locations)
 *   2. Deploy > New deployment > Web app > Execute as: Me > Who has access: Anyone.
 *   3. Paste the /exec URL into CHECKOUT_URL in js/app.js.
 */
var PRICES = { // cents
  'Volunteer Buy-Out': 5000,
  'Monsters After Dark': 1000,
  'Fresno State Tailgate': 2000,
  'Super Fan Season Pass': 2500,
  'Banquet Ticket': 100 // TEST price; set back to 500
};
var RETURN_URL = 'https://westclovismonsters.github.io/monsters-2027/?paid=1#store';

function doGet(e) {
  try {
    var cart = JSON.parse((e && e.parameter && e.parameter.cart) || '{}');
    var lines = [];
    Object.keys(cart).forEach(function (name) {
      var qty = Math.floor(Number(cart[name]));
      if (!PRICES[name] || !(qty > 0) || qty > 50) return;
      lines.push({ name: name, quantity: String(qty), base_price_money: { amount: PRICES[name], currency: 'USD' } });
    });
    if (!lines.length) return json({ error: 'empty' });
    var props = PropertiesService.getScriptProperties();
    var res = UrlFetchApp.fetch('https://connect.squareup.com/v2/online-checkout/payment-links', {
      method: 'post',
      contentType: 'application/json',
      headers: { Authorization: 'Bearer ' + props.getProperty('SQUARE_TOKEN') },
      muteHttpExceptions: true,
      payload: JSON.stringify({
        idempotency_key: Utilities.getUuid(),
        order: { location_id: props.getProperty('SQUARE_LOCATION'), line_items: lines },
        checkout_options: { redirect_url: RETURN_URL, ask_for_shipping_address: false },
      })
    });
    var body = JSON.parse(res.getContentText());
    if (body.payment_link && body.payment_link.url) return json({ url: body.payment_link.url });
    console.error(res.getContentText());
    var e0 = (body.errors && body.errors[0]) || {};
    return json({ error: 'square', status: res.getResponseCode(), code: e0.code || '', detail: e0.detail || '' });
  } catch (err) {
    console.error(err);
    return json({ error: 'server' });
  }
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
