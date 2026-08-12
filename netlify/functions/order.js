const { Resend } = require("resend");

const clean = (value, limit = 200) => String(value || "").trim().slice(0, limit);
const escapeHtml = (value) => clean(value, 1000)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;")
  .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return { statusCode: 405, body: "Method not allowed" };

  try {
    const { name, phone, city, address, quantity } = JSON.parse(event.body || "{}");
    const order = {
      name: clean(name),
      phone: clean(phone, 30),
      city: clean(city),
      address: clean(address, 500),
      quantity: Math.max(1, Math.min(5, Number(quantity) || 1))
    };

    if (order.name.length < 2 || !/^[0-9+()\s-]{8,20}$/.test(order.phone) || order.city.length < 2 || order.address.length < 5) {
      return { statusCode: 400, body: JSON.stringify({ error: "Veuillez vérifier les informations." }) };
    }
    if (!process.env.RESEND_API_KEY || !process.env.RESEND_FROM) {
      console.error("Missing RESEND_API_KEY or RESEND_FROM");
      return { statusCode: 500, body: JSON.stringify({ error: "Service de commande non configuré." }) };
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const total = order.quantity * 199;
    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM,
      to: ["nizarbks59@gmail.com"],
      replyTo: process.env.RESEND_REPLY_TO || undefined,
      subject: `Nouvelle commande MagStand — ${order.name} (${total} DH)`,
      html: `<div style="font-family:Arial,sans-serif;max-width:600px"><h2>Nouvelle commande MagStand</h2><p><b>Prix total :</b> ${total} DH</p><table cellpadding="8" style="border-collapse:collapse"><tr><td><b>Client</b></td><td>${escapeHtml(order.name)}</td></tr><tr><td><b>Téléphone</b></td><td><a href="tel:${escapeHtml(order.phone)}">${escapeHtml(order.phone)}</a></td></tr><tr><td><b>Ville</b></td><td>${escapeHtml(order.city)}</td></tr><tr><td><b>Adresse</b></td><td>${escapeHtml(order.address)}</td></tr><tr><td><b>Quantité</b></td><td>${order.quantity}</td></tr><tr><td><b>Paiement</b></td><td>À la livraison</td></tr></table></div>`
    });
    if (error) throw new Error(error.message);
    return { statusCode: 200, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ok: true }) };
  } catch (error) {
    console.error(error);
    return { statusCode: 500, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: "Une erreur est survenue. Réessayez." }) };
  }
};
