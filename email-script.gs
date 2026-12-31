// Paste into script.google.com while signed in as bdm2.makoons@gmail.com
function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  var clean = function (v) { return String(v || '').replace(/[\r\n]+/g, ' ').slice(0, 80); };
  var centre = clean(d.centre), partner = clean(d.partner), goal = clean(d.goal);
  if (centre && partner && goal) {
    MailApp.sendEmail('bdm2@makoons.com', '2027 admission goal: ' + centre,
      'Name of centre: ' + centre + '\nBusiness partner: ' + partner + '\nAdmission goal 2027: ' + goal);
  }
  return ContentService.createTextOutput('ok');
}
