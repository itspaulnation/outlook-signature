/*
 * Email signature for Outlook.
 * Puts the signature into new messages, replies and forwards.
 *
 * To change the signature, edit the lines right below and save. Outlook picks it up by itself.
 *
 * Plain, older JavaScript on purpose: classic Outlook for Windows runs this file in a small engine
 * where newer syntax, even "a ? b : c", can stop it from loading.
 */

// ---- What it says ----
var NAME = "Paul Alleyne";
var LINE = "RevOps systems, automation and AI";
var LINK_LABEL = "LinkedIn";
var LINK = "https://www.linkedin.com/in/paul-alleyne/";

// New messages get the banner. Replies and forwards get just the text.
var BANNER_FILE = "signature-banner.png";
var BANNER = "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";

// ---- How it looks ----
// Every style is also written the old HTML way (font, b, border="0"), so it still looks right
// in mail apps that drop or rewrite CSS.
function textLine(size, height, oldSize, color, html) {
  var font = "font-family:'Segoe UI',-apple-system,BlinkMacSystemFont,Arial,sans-serif;font-size:" + size + "px;color:" + color + ";";
  return '<div style="margin:0;line-height:' + height + 'px;"><font face="Segoe UI, Arial, sans-serif" size="' + oldSize + '" color="' + color + '" style="' + font + '">' + html + "</font></div>";
}

function signatureHtml(withBanner) {
  var link = '<a href="' + LINK + '" style="color:#3B63A8;text-decoration:underline;"><font color="#3B63A8">' + LINK_LABEL + "</font></a>";
  var html = '<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;"><tr><td style="padding:12px 0 0 0;">';
  html += textLine(16, 22, 3, "#243551", "<b>" + NAME + "</b>");
  html += textLine(13, 18, 2, "#606674", LINE);
  html += textLine(13, 18, 2, "#3B63A8", link);
  html += "</td></tr>";
  if (withBanner) {
    html += '<tr><td style="padding:14px 0 0 0;"><img src="cid:' + BANNER_FILE + '" width="420" height="56" border="0" alt="" style="display:block;width:420px;max-width:100%;height:auto;"></td></tr>';
  }
  return html + "</table>";
}

function signatureText() {
  return NAME + "\n" + LINE + "\n" + LINK;
}

// ---- Putting it into the message ----
function worked(result) {
  return Boolean(result) && result.status === "succeeded";
}

function hasBanner(attachments) {
  for (var i = 0; i < attachments.length; i++) {
    if (attachments[i].name === BANNER_FILE) { return true; }
  }
  return false;
}

function addSignature(event, lookForBanner) {
  var item = Office.context.mailbox.item;
  var open = true;

  // Outlook waits until it hears this, so every path below ends here.
  function finish() {
    if (open) {
      open = false;
      event.completed();
    }
  }

  // Runs a step. If it breaks, does the next best thing instead of leaving Outlook waiting.
  function safely(step, nextBest) {
    return function (result) {
      try { step(result); } catch (error) { (nextBest || finish)(); }
    };
  }

  var insertText = safely(function () {
    item.body.setSignatureAsync(signatureText(), { coercionType: "text" }, finish);
  });

  var insertWithoutBanner = safely(function () {
    item.body.setSignatureAsync(signatureHtml(false), { coercionType: "html" }, function (result) {
      if (worked(result)) { finish(); } else { insertText(); }
    });
  }, insertText);

  function insertWithBanner(attachmentId) {
    // If the signature doesn't go in, take the attached picture out again.
    var undo = safely(function () {
      if (!attachmentId) { insertWithoutBanner(); return; }
      item.removeAttachmentAsync(attachmentId, insertWithoutBanner);
    }, insertWithoutBanner);
    safely(function () {
      item.body.setSignatureAsync(signatureHtml(true), { coercionType: "html" }, function (result) {
        if (worked(result)) { finish(); } else { undo(); }
      });
    }, undo)();
  }

  var attachBanner = safely(function () {
    item.addFileAttachmentFromBase64Async(BANNER, BANNER_FILE, { isInline: true }, function (result) {
      if (worked(result)) { insertWithBanner(result.value); } else { insertWithoutBanner(); }
    });
  }, insertWithoutBanner);

  var attachBannerOnce = safely(function () {
    item.getAttachmentsAsync(function (result) {
      if (worked(result) && hasBanner(result.value)) { insertWithBanner(); } else { attachBanner(); }
    });
  }, attachBanner);

  safely(function () {
    item.getComposeTypeAsync(function (result) {
      var message = {};
      if (worked(result) && result.value) { message = result.value; }
      if (message.coercionType === "text") { insertText(); return; }
      if (message.composeType !== "newMail") { insertWithoutBanner(); return; }
      if (lookForBanner) { attachBannerOnce(); } else { attachBanner(); }
    });
  }, insertWithoutBanner)();
}

// Phones don't support listing a message's attachments, so there the banner goes straight in.
function onPhone() {
  try {
    var host = Office.context.mailbox.diagnostics.hostName;
    return !host || host === "OutlookIOS" || host === "OutlookAndroid";
  } catch (error) {
    return true;
  }
}

// Outlook calls this by itself when a new message, reply or forward opens. It sometimes runs late,
// after the button was already used, so it looks for the banner before attaching it.
function onNewMessageComposeHandler(event) {
  addSignature(event, !onPhone());
}

// The "Add signature" button, for putting it back or adding it where Outlook didn't.
function addSignatureButton(event) {
  addSignature(event, true);
}

Office.onReady();
Office.actions.associate("onNewMessageComposeHandler", onNewMessageComposeHandler);
Office.actions.associate("addSignatureButton", addSignatureButton);
