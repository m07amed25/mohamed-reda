import assert from "node:assert/strict";
import test from "node:test";
import { createContactHandler } from "../server/contact.ts";
import { createContactDelivery, renderOwnerEmail, renderReceiptEmail } from "../server/contact-mail.ts";

const inquiry = {
  name: "Sam Example",
  email: "sam@example.com",
  phone: "+12025550104",
  jobTitle: "Design director",
  company: "Example Studio",
  companyWebsite: "https://studio.example/work",
  location: "Toronto, Canada",
  profileUrl: "https://example.com/sam",
  preferredContact: "WhatsApp",
  projectType: "Website or web app",
  budget: "3,000",
  budgetCurrency: "CAD",
  timeline: "Launch in eight weeks",
  teamSize: "1–10",
  message: "I'd like a <script> tag displayed as text.",
  referral: "GitHub",
};

function request(body: unknown, headers?: Record<string, string>) {
  return new Request("https://portfolio.example/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
  });
}

test("delivers the inquiry to the owner and sends the visitor a signed copy", async () => {
  const mail: Parameters<Parameters<typeof createContactDelivery>[1]>[0][] = [];
  const handle = createContactHandler(createContactDelivery("owner@example.com", async (message) => {
    mail.push(message);
  }));

  const response = await handle(request({ ...inquiry, phoneCountry: "US" }));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true, copySent: true });
  assert.equal(mail.length, 2);
  assert.equal(mail[0].from, "owner@example.com");
  assert.equal(mail[0].to, "owner@example.com");
  assert.equal(mail[0].replyTo, "sam@example.com");
  assert.equal(mail[0].subject, "New inquiry from Sam Example · Website or web app");
  assert.match(mail[0].html, /&lt;script&gt;/);
  assert.match(mail[0].html, /mailto:sam@example\.com/);
  assert.match(mail[0].html, /https:\/\/wa\.me\/12025550104/);
  assert.match(mail[0].html, /tel:\+12025550104/);
  assert.match(mail[0].html, /href="https:\/\/studio\.example\/work"/);
  assert.match(mail[0].html, /href="https:\/\/example\.com\/sam"/);
  assert.match(mail[0].text, /Example Studio/);
  assert.equal(mail[1].to, "sam@example.com");
  assert.equal(mail[1].replyTo, "owner@example.com");
  assert.equal(mail[1].subject, "Thanks for reaching out, Sam - Mohamed Reda");
  assert.match(mail[1].html, /&lt;script&gt;/);
  assert.doesNotMatch(mail[1].html, /What happens next|#131313/i);
  assert.match(mail[1].html, /via WhatsApp/);
  assert.match(mail[1].text, /via WhatsApp/);
  assert.match(mail[1].html, /https:\/\/github\.com\/m07amed25/);
  for (const message of mail) {
    assert.match(message.text, /Phone country: United States/);
    assert.match(message.html, /Phone country[\s\S]*United States/);
  }
  for (const value of Object.values(inquiry)) assert.ok(mail[1].text.includes(value), `The copy is missing: ${value}`);
  for (const value of [inquiry.phone, inquiry.jobTitle, inquiry.companyWebsite, inquiry.location, inquiry.profileUrl, inquiry.preferredContact]) {
    assert.ok(mail[0].text.includes(value), `The owner’s email is missing: ${value}`);
  }
  for (const message of mail) {
    assert.match(message.text, /Project type: Website or web app/);
    assert.match(message.text, /Budget: 3,000 CAD/);
    assert.match(message.text, /Timeline: Launch in eight weeks/);
  }
  assert.match(mail[1].text, /Best,\s+Mohamed Reda/);
});

test("accepts an inquiry without the optional contact fields", async () => {
  const mail: Parameters<Parameters<typeof createContactDelivery>[1]>[0][] = [];
  const handle = createContactHandler(createContactDelivery("owner@example.com", async (message) => {
    mail.push(message);
  }));

  const response = await handle(request({ name: inquiry.name, email: inquiry.email, message: inquiry.message }));
  assert.deepEqual(await response.json(), { ok: true, copySent: true });
  assert.equal(mail.length, 2);
  assert.equal(mail[0].subject, "New inquiry from Sam Example");
  assert.doesNotMatch(mail[0].html, /https:\/\/wa\.me\//);
  assert.doesNotMatch(mail[0].html, /tel:/);
  assert.match(mail[1].html, /via email/);
  assert.match(mail[1].text, /via email/);
  for (const message of mail) {
    assert.doesNotMatch(message.text, /Phone:|Phone country:|Job title:|Company website:|City and country:|Professional profile:|Preferred contact method:|Project type:|Budget:|Timeline:/);
    assert.doesNotMatch(message.html, /ESTIMATED BUDGET|Project details/i);
  }
});

test("defaults an entered budget to USD when no currency is supplied", async () => {
  const mail: Parameters<Parameters<typeof createContactDelivery>[1]>[0][] = [];
  const handle = createContactHandler(createContactDelivery("owner@example.com", async (message) => {
    mail.push(message);
  }));

  const response = await handle(request({
    name: inquiry.name, email: inquiry.email, message: inquiry.message, budget: "2500–4000",
  }));
  assert.equal(response.status, 200);
  assert.equal(mail.length, 2);
  for (const message of mail) assert.match(message.text, /Budget: 2500–4000 USD/);
});

test("keeps a delivered inquiry successful if its copy cannot be sent", async () => {
  const handle = createContactHandler(createContactDelivery("owner@example.com", async ({ to }) => {
    if (to !== "owner@example.com") throw new Error("Receipt delivery failed");
  }));
  const response = await handle(request(inquiry));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true, copySent: false });
});

test("rejects invalid, cross-origin, and oversized requests without sending mail", async () => {
  let delivered = 0;
  const handle = createContactHandler(async () => { delivered++; return true; });

  assert.equal((await handle(request({ ...inquiry, email: "a@example.com,b@example.com" }))).status, 400);
  assert.equal((await handle(request({ ...inquiry, companyWebsite: "mailto:sam@example.com" }))).status, 400);
  assert.equal((await handle(request({ ...inquiry, profileUrl: "mailto:sam@example.com" }))).status, 400);
  assert.equal((await handle(request({ ...inquiry, preferredContact: "Unknown" }))).status, 400);
  assert.equal((await handle(request({ ...inquiry, projectType: "Unknown" }))).status, 400);
  assert.equal((await handle(request({ ...inquiry, budgetCurrency: "ZZZ" }))).status, 400);
  const missingPhone = await handle(request({ ...inquiry, phone: "" }));
  assert.equal(missingPhone.status, 400);
  assert.deepEqual(await missingPhone.json(), {
    error: "Enter a complete phone number for your preferred contact method.",
  });
  assert.equal((await handle(request({ ...inquiry, phone: { number: "555-0104" } }))).status, 400);
  assert.equal((await handle(request({ ...inquiry, phoneCountry: "ZZ" }))).status, 400);
  assert.equal((await handle(request({ ...inquiry, jobTitle: "x".repeat(101) }))).status, 400);
  assert.equal((await handle(request({ ...inquiry, message: "  " }))).status, 400);
  assert.equal((await handle(request(inquiry, { Origin: "https://other.example" }))).status, 403);
  assert.equal((await handle(request({ ...inquiry, padding: "x".repeat(33_000) }))).status, 413);
  assert.equal(delivered, 0);
});

test("ignores the bot field and limits repeated submissions to one recipient", async () => {
  let delivered = 0;
  const handle = createContactHandler(async () => { delivered++; return true; });

  assert.equal((await handle(request({ ...inquiry, website: "https://spam.example" }))).status, 200);
  assert.equal((await handle(request(inquiry))).status, 200);
  assert.equal((await handle(request(inquiry))).status, 200);
  assert.equal((await handle(request(inquiry))).status, 429);
  assert.equal(delivered, 2);
});

test("returns a failure when the inquiry cannot be delivered", async () => {
  const handle = createContactHandler(async () => { throw new Error("SMTP unavailable"); });
  assert.equal((await handle(request(inquiry))).status, 502);
});

test("renderOwnerEmail renders a minimal, responsive, single-column template without heavy chrome", async () => {
  const longToken = "a".repeat(80);
  const result = await renderOwnerEmail(
    {
      ...inquiry,
      name: `Sam\nExample ${longToken}`,
      email: `sam.${longToken}@example.com\r\n`,
      company: `Studio${longToken}`,
      phoneCountry: "US",
      projectType: "Website\nor web app",
      message: `Line one ${longToken}\nLine two with <script>alert(1)</script>`,
      companyWebsite: "javascript:alert(1)",
      profileUrl: "mailto:sam@example.com",
    },
    new Date("2026-12-04T00:00:00Z"),
  );

  // Single-line subject & mailto sanitization
  assert.equal(result.subject, `New inquiry from Sam Example ${longToken} · Website or web app`);
  assert.match(result.html, new RegExp(`mailto:sam\\.${longToken}@example\\.com\\?subject=`));

  // Responsive viewport, media queries, inner dark-mode canvas, and fluid container
  assert.match(result.html, /<meta[^>]+name="viewport"[^>]+width=device-width/);
  assert.match(result.html, /@media only screen and \(max-width:\s*600px\)/);
  assert.match(result.html, /@media \(prefers-color-scheme:\s*dark\)/);
  assert.match(result.html, /class="email-canvas"/);
  assert.match(result.html, /\.email-canvas[\s\S]*background-color:\s*#0f0f10\s*!important/);
  assert.match(result.html, /\.email-container[\s\S]*background-color:\s*#0f0f10\s*!important/);
  assert.match(result.html, /max-width:\s*560px/);
  assert.match(result.html, /<h1[^>]*overflow-wrap:anywhere[^>]*word-break:break-word/);
  assert.match(result.html, new RegExp(`<p[^>]*overflow-wrap:anywhere[^>]*word-break:break-word[^>]*>[^<]*Studio${longToken}`));
  assert.match(result.html, /<p[^>]*overflow-wrap:anywhere[^>]*word-break:break-word[^>]*>Portfolio contact form/);

  // Minimal editorial chrome (no dark masthead, no summary strip)
  assert.doesNotMatch(result.html, /#131313/i);
  assert.doesNotMatch(result.html, /ESTIMATED BUDGET|TARGET TIMELINE|PREFERRED CONTACT/);
  assert.match(result.html, /Mohamed Reda/);
  assert.match(result.html, /Dec 4, 2026/);

  // Inline actions, escaped multiline message, unsafe URLs rendered as plain text only
  assert.match(result.html, /https:\/\/wa\.me\/12025550104/);
  assert.match(result.html, /tel:\+12025550104/);
  assert.match(
    result.html,
    new RegExp(`Line one ${longToken}<br\\s*\\/?>Line two with &lt;script&gt;alert\\(1\\)&lt;\\/script&gt;`),
  );
  assert.doesNotMatch(result.html, /href="javascript:/i);
  assert.match(result.html, />javascript:alert\(1\)</);
  assert.doesNotMatch(result.html, /<a[^>]+href="mailto:sam@example\.com"[^>]*>mailto:sam@example\.com<\/a>/);
  assert.match(result.html, />mailto:sam@example\.com</);
});

test("renderReceiptEmail adapts follow-up phrasing, handles blank first name, and stays minimal", async () => {
  const longUrl = `https://studio.example/${"b".repeat(80)}`;
  const phoneCallReceipt = await renderReceiptEmail(
    {
      ...inquiry,
      phoneCountry: "US",
      name: "   ",
      preferredContact: "Phone call",
      companyWebsite: longUrl,
      profileUrl: "javascript:alert(1)",
    },
    new Date("2026-12-04T00:00:00Z"),
  );

  assert.equal(phoneCallReceipt.subject, "Thanks for reaching out, there - Mohamed Reda");
  assert.match(phoneCallReceipt.html, /<h1[^>]*overflow-wrap:anywhere[^>]*word-break:break-word[^>]*>Thanks for reaching out, there\./);
  assert.match(phoneCallReceipt.html, /via a phone call/);
  assert.match(phoneCallReceipt.html, /1–2 business days/);
  assert.doesNotMatch(phoneCallReceipt.html, /What happens next|#131313/i);
  assert.match(phoneCallReceipt.html, /<meta[^>]+name="viewport"/);
  assert.match(phoneCallReceipt.html, /class="email-canvas"/);
  assert.match(phoneCallReceipt.html, new RegExp(`href="${longUrl}"`));
  assert.doesNotMatch(phoneCallReceipt.html, /href="javascript:/i);
  assert.match(phoneCallReceipt.html, />javascript:alert\(1\)</);
  assert.match(phoneCallReceipt.html, /© 2026 Mohamed Reda/);
  assert.match(phoneCallReceipt.html, /https:\/\/github\.com\/m07amed25/);
  assert.match(phoneCallReceipt.text, /Hi there,/);
  assert.match(phoneCallReceipt.text, /via a phone call/);

  const emailReceipt = await renderReceiptEmail(
    { ...inquiry, phoneCountry: "US", preferredContact: "Email" },
    new Date("2026-12-04T00:00:00Z"),
  );
  assert.match(emailReceipt.html, /via email/);
  assert.match(emailReceipt.text, /via email/);
});

test("wraps unbreakable header/subtitle/footer strings and applies dark-mode background inside body wrappers", async () => {
  const longName = "N".repeat(80);
  const longCompany = "C".repeat(80);
  const longEmail = `${"e".repeat(60)}@${"d".repeat(40)}.example`;
  const longInquiry = {
    ...inquiry,
    phoneCountry: "US",
    name: longName,
    company: longCompany,
    email: longEmail,
  };

  const owner = await renderOwnerEmail(longInquiry, new Date("2026-12-04T00:00:00Z"));
  const receipt = await renderReceiptEmail(longInquiry, new Date("2026-12-04T00:00:00Z"));

  // Heading, subtitle, and owner footer carry wrapping rules so tables never overflow mobile viewports
  assert.match(owner.html, new RegExp(`<h1[^>]*overflow-wrap:anywhere[^>]*word-break:break-word[^>]*>${longName}</h1>`));
  assert.match(owner.html, new RegExp(`<p[^>]*overflow-wrap:anywhere[^>]*word-break:break-word[^>]*>[^<]*${longCompany}[^<]*</p>`));
  assert.match(owner.html, new RegExp(`<p[^>]*overflow-wrap:anywhere[^>]*word-break:break-word[^>]*>Portfolio contact form[^<]*${longEmail}[^<]*</p>`));
  assert.match(receipt.html, new RegExp(`<h1[^>]*overflow-wrap:anywhere[^>]*word-break:break-word[^>]*>Thanks for reaching out, ${longName}\\.</h1>`));

  // Dark-mode background targets inner canvas & container wrappers (not only <body>)
  for (const html of [owner.html, receipt.html]) {
    assert.match(html, /class="email-canvas"/);
    assert.match(html, /class="email-container-cell"/);
    assert.match(html, /\.email-canvas[\s\S]*\.email-container-cell[\s\S]*background-color:\s*#0f0f10\s*!important/);
  }
});
