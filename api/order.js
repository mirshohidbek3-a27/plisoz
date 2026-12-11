export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  try {
    const order = req.body;
    if (!order?.orderId || !order?.customer?.phone || !Array.isArray(order.items) || !order.items.length) {
      return res.status(400).json({ error: "Buyurtma ma'lumotlari noto'g'ri" });
    }
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    if (!token || !chatId) return res.status(503).json({ error: "Telegram server sozlamalari kiritilmagan" });
    const lines = [
      "🛒 YANGI VACUNOVA BUYURTMASI",
      `Raqam: ${order.orderId}`,
      `Mijoz: ${order.customer.firstName || ""} ${order.customer.lastName || ""}`,
      `Telefon: ${order.customer.phone}`,
      `Manzil: ${order.customer.region || ""}, ${order.customer.city || ""}, ${order.customer.address || ""}`,
      "",
      ...order.items.map(x => `• ${x.name} × ${x.qty} — ${(x.price * x.qty).toLocaleString("uz-UZ")} so'm`),
      "",
      `Jami: ${Number(order.total).toLocaleString("uz-UZ")} so'm`,
      `Izoh: ${order.customer.note || "Yo'q"}`
    ];
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: lines.join("\n") })
    });
    const result = await response.json();
    if (!response.ok || !result.ok) return res.status(502).json({ error: "Telegram xabarni yubora olmadi" });
    return res.status(200).json({ ok: true, orderId: order.orderId });
  } catch (error) {
    return res.status(500).json({ error: "Server xatosi" });
  }
}
