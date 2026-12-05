/**
 * West Clovis Monsters app: Contact form -> board inbox.
 * Deploy this from the westclovismonsters@gmail.com Google account:
 *   Deploy > New deployment > Web app > Execute as: Me > Who has access: Anyone.
 * Paste the /exec URL into CONTACT_URL in js/app.js.
 */
var TO = 'westclovismonsters@gmail.com';

function doPost(e) {
  var p = (e && e.parameter) || {};
  if (p.website) return ContentService.createTextOutput('ok'); // spam trap
  var clean = function (v, max) { return String(v || '').replace(/[\r\n]+/g, ' ').trim().slice(0, max || 200); };
  var topic = clean(p.topic, 60) || 'General';
  var name = clean(p.name, 80) || 'Unknown';
  var email = clean(p.email, 120);
  var body = [
    'Topic: ' + topic,
    'Name: ' + name,
    'Email: ' + email,
    'Phone: ' + clean(p.phone, 40),
    'Athlete name(s): ' + clean(p.athlete, 200),
    '',
    String(p.message || '').slice(0, 5000),
    '',
    'Sent from the West Clovis Monsters app.'
  ].join('\n');
  var opts = { to: TO, subject: topic + ': ' + name, body: body, name: 'Monsters App' };
  if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) opts.replyTo = email;
  MailApp.sendEmail(opts);
  return ContentService.createTextOutput('ok');
}
