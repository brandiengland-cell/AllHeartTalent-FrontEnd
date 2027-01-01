// All Heart Talent website forms → Google Sheet + email routing.
// Paste this whole file into Extensions > Apps Script on the "Website Sign-ups" sheet,
// then Deploy > Manage deployments > edit (pencil) > Version: New version > Deploy.

// ---- Team inboxes (edit here if an address changes) ----
const TEAM = {
  contact: 'contact@allhearttalent.com',
  applications: 'applications@allhearttalent.com',
  creators: 'creators@allhearttalent.com',
  bg: 'bg@allhearttalent.com',
  kello: 'kello@allhearttalent.com',
  annaLisa: 'anna-lisa@allhearttalent.com',
  wendy: 'wendy@allhearttalent.com', // children & minors
};

// Preferred agent picked on the Apply form → that agent's inbox (matched on the start of the name)
const AGENTS = {
  'Brandi/Liz': 'brandi@allhearttalent.com',
  'Annette Kwok': 'annette@allhearttalent.com',
  'Katie Goett': 'katie.g@allhearttalent.com',
  'Anna-Lisa': 'anna-lisa@allhearttalent.com',
  'Nicole Biernaski': 'nicole@allhearttalent.com',
  'Wendy': TEAM.wendy,
  'Kathryn (Katie) MacMillan': 'kello@allhearttalent.com',
  'Annie Crangulescu': 'bg@allhearttalent.com',
};

function routeFor(tab, p) {
  const to = new Set();
  if (tab === 'Applications') {
    // Priority: 1) minor → Wendy  2) preferred agent → that agent  3) by division
    const agent = p['Preferred agent'] || '';
    const agentKey = Object.keys(AGENTS).find((name) => agent.indexOf(name) === 0);
    if (p['Under 18'] === 'Yes') to.add(TEAM.wendy);
    else if (agentKey) to.add(AGENTS[agentKey]);
    else {
      const parts = (p['Applying for'] || '').split(', ').filter(String);
      if (parts.some((x) => /Influencers/.test(x))) to.add(TEAM.creators);
      if (parts.some((x) => !/Influencers/.test(x)) || !parts.length) to.add(TEAM.applications);
    }
    // Applicant asked us to share with the Inclusive Division: copy that inbox as well
    if (p['Share with Inclusive Division'] === 'Yes') to.add(TEAM.kello);
  } else if (tab === 'Booking requests') {
    const type = p['Type'] || '';
    const casting = p['Casting type'] || '';
    if (type === 'Voice booking request') to.add(TEAM.annaLisa);
    else if (type === 'Creator campaign brief') to.add(TEAM.creators);
    else if (type === 'Casting request' && casting === 'Background') to.add(TEAM.bg);
    else if (type === 'Casting request' && casting === 'Inclusive Division') to.add(TEAM.kello);
    else to.add(TEAM.contact); // TV & film, commercial, print, speakers
  } else {
    to.add(TEAM.contact); // general contact, AH Productions, anything else
  }
  return Array.from(to).join(',');
}

function doPost(e) {
  const p = e.parameter;
  const tab = p._form || 'Workshop sign-ups';
  const ss = SpreadsheetApp.getActive();
  const sheet = ss.getSheetByName(tab) || ss.insertSheet(tab);

  // Save the row (every form, always)
  let headers = sheet.getLastRow() ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0] : [];
  if (!headers.length) { headers = ['Date']; sheet.getRange(1, 1).setValue('Date').setFontWeight('bold'); sheet.setFrozenRows(1); }
  Object.keys(p).filter((k) => k.charAt(0) !== '_').forEach((k) => {
    if (headers.indexOf(k) === -1) { headers.push(k); sheet.getRange(1, headers.length).setValue(k).setFontWeight('bold'); }
  });
  const to = tab === 'Workshop sign-ups' ? '' : routeFor(tab, p);
  if (headers.indexOf('Sent to') === -1 && to) { headers.push('Sent to'); sheet.getRange(1, headers.length).setValue('Sent to').setFontWeight('bold'); }
  if (headers.indexOf('Email status') === -1 && to) { headers.push('Email status'); sheet.getRange(1, headers.length).setValue('Email status').setFontWeight('bold'); }
  sheet.appendRow(headers.map((h) => h === 'Date' ? new Date() : h === 'Sent to' ? to : (p[h] || '')));
  const row = sheet.getLastRow();

  // Email the right inbox (workshop sign-ups are sheet only)
  if (to) {
    const who = p['Full name'] || p['Name & company'] || p['Name & production / company'] || p['Your name & company'] || p['Organization'] || p['Brand / company'] || 'Someone';
    const label = p['Type'] || tab.replace(/s$/, '').toLowerCase();
    const body = Object.keys(p).filter((k) => k.charAt(0) !== '_' && p[k]).map((k) => k + ': ' + p[k]).join('\n\n');
    let status = 'Sent';
    try {
      MailApp.sendEmail({ to: to, subject: 'New website ' + label.toLowerCase() + ': ' + who, body: body, replyTo: p['Email'] || TEAM.contact });
    } catch (err) {
      status = 'FAILED: ' + err.message; // the application itself is already saved above
    }
    sheet.getRange(row, headers.indexOf('Email status') + 1).setValue(status);
  }
  return ContentService.createTextOutput('ok');
}

// Run this one from the toolbar to check email: it asks for any missing permission,
// then sends one test email to contact@ and brandi@.
function testEmail() {
  ScriptApp.requireAllScopes(ScriptApp.AuthMode.FULL);
  MailApp.sendEmail({ to: TEAM.contact + ',' + AGENTS['Brandi/Liz'], subject: 'New website application: EMAIL TEST', body: 'If you can read this, website emails are working.' });
  console.log('Test email sent. Emails left today: ' + MailApp.getRemainingDailyQuota());
}
