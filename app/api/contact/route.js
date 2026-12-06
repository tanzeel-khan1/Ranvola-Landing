// import nodemailer from "nodemailer";

// export const runtime = "nodejs";

// const esc = (s) =>
//   String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// const clean = (v, n) => String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, n);

// // Very small in-memory rate limit (per server instance).
// const hits = new Map();
// function limited(ip) {
//   const now = Date.now();
//   const arr = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
//   arr.push(now);
//   hits.set(ip, arr);
//   return arr.length > 5;
// }

// export async function POST(req) {
//   let b;
//   try { b = await req.json(); } catch { return Response.json({ error: "Invalid request." }, { status: 400 }); }

//   if (b.company) return Response.json({ ok: true }); // honeypot: bots fill this

//   const ip = (req.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
//   if (limited(ip)) return Response.json({ error: "Too many requests. Please try again later." }, { status: 429 });

//   const name = clean(b.name, 100);
//   const email = clean(b.email, 150);
//   const phone = clean(b.phone, 40);
//   const role = clean(b.role, 40);
//   const message = String(b.message ?? "").trim().slice(0, 2000);

//   if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
//     return Response.json({ error: "Please enter your name and a valid email." }, { status: 400 });

//   const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
//   if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS)
//     return Response.json({ error: "The form is not configured yet. Please try again later." }, { status: 500 });

//   const port = Number(SMTP_PORT || 465);
//   const transporter = nodemailer.createTransport({
//     host: "smtp.gmail.com",
//     port: 465, // 587 ki jagah 465 bhi try kar sakte hain
//     secure: true,
//     auth: {
//       user: SMTP_USER,
//       pass: SMTP_PASS,
//     },
//     tls: {
//       rejectUnauthorized: false, // Local testing mein certificate error bypass karne ke liye
//     },
//     logger: true,
//     debug: true,
//   });
  
  
//   try {
//     await transporter.verify();
//     console.log("Gmail SMTP connection verified");
  
//     await transporter.sendMail({
//       from: `"Ranvola website" <${SMTP_USER}>`,
//       to: CONTACT_TO || SMTP_USER,
//       replyTo: `${name.replace(/[<>"]/g, "")} <${email}>`,
//       subject: `New Ranvola trial request from ${name}`,
//       text,
//       html,
//     });
  
//     return Response.json({ ok: true });
  
//   } catch (e) {
//     console.error("SMTP DIAGNOSTIC:", {
//       message: e.message,
//       code: e.code,
//       command: e.command,
//       originalCode: e.originalCode,
//       response: e.response,
//       stack: e.stack,
//     });
  
//     return Response.json(
//       { error: "We couldn't send your message. Please try again." },
//       { status: 500 }
//     );
//   }
//   const text = `New Ranvola trial request\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || "-"}\nRole: ${role || "-"}\n\nMessage:\n${message || "-"}\n`;
//   const html = `<h2>New Ranvola trial request</h2>
// <p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}<br><b>Phone:</b> ${esc(phone || "-")}<br><b>Role:</b> ${esc(role || "-")}</p>
// <p><b>Message:</b><br>${esc(message || "-").replace(/\n/g, "<br>")}</p>`;

//   try {
//     await transporter.sendMail({
//       from: `"Ranvola website" <${SMTP_USER}>`,
//       to: CONTACT_TO || SMTP_USER,
//       replyTo: `${name.replace(/[<>"]/g, "")} <${email}>`,
//       subject: `New Ranvola trial request from ${name}`,
//       text,
//       html,
//     });
//     return Response.json({ ok: true });
//   } catch (e) {
//     console.error("Contact form email failed:", e);
//     return Response.json({ error: "We couldn’t send your message. Please try again." }, { status: 500 });
//   }
// }
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clean = (v, n) => String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, n);

// Very small in-memory rate limit (per server instance).
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > 5;
}

export async function POST(req) {
  let b;
  try {
    b = await req.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  if (b.company) return Response.json({ ok: true }); // honeypot: bots fill this

  const ip = (req.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  if (limited(ip)) {
    return Response.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  }

  const name = clean(b.name, 100);
  const email = clean(b.email, 150);
  const phone = clean(b.phone, 40);
  const role = clean(b.role, 40);
  const message = String(b.message ?? "").trim().slice(0, 2000);

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Please enter your name and a valid email." }, { status: 400 });
  }

  const { SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_USER || !SMTP_PASS) {
    return Response.json({ error: "The form is not configured yet. Please try again later." }, { status: 500 });
  }

  // 1. Pehle text aur html variables banayein
  const text = `New Ranvola trial request\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || "-"}\nRole: ${role || "-"}\n\nMessage:\n${message || "-"}\n`;
  const html = `<h2>New Ranvola trial request</h2>
<p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}<br><b>Phone:</b> ${esc(phone || "-")}<br><b>Role:</b> ${esc(role || "-")}</p>
<p><b>Message:</b><br>${esc(message || "-").replace(/\n/g, "<br>")}</p>`;

  // 2. Phir transporter banayein
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
    tls: {
      rejectUnauthorized: false,
    },
  });

  // 3. Ab email send karein
  try {
    await transporter.sendMail({
      from: `"Ranvola website" <${SMTP_USER}>`,
      to: CONTACT_TO || SMTP_USER,
      replyTo: `${name.replace(/[<>"]/g, "")} <${email}>`,
      subject: `New Ranvola trial request from ${name}`,
      text,
      html,
    });

    return Response.json({ ok: true });
  } catch (e) {
    console.error("Contact form email failed:", e);
    return Response.json(
      { error: "We couldn't send your message. Please try again." },
      { status: 500 }
    );
  }
}
