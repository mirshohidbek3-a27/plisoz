export const handler = async (event) => {
  if (event.httpMethod !== "POST") return { statusCode: 405, body: JSON.stringify({ error: "Method not allowed" }) };
  try {
    const order = JSON.parse(event.body || "{}");
    if (!order.orderId || !order.customer?.phone || !Array.isArray(order.items) || !order.items.length)
      return { statusCode: 400, body: JSON.stringify({ error: "Buyurtma ma'lumotlari noto'g'ri" }) };
    const token = process.env.TELEGRAM_BOT_TOKEN, chatId = process.env.TELEGRAM_CHAT_ID;
    if (!token || !chatId) return { statusCode: 503, body: JSON.stringify({ error: "Telegram sozlamalari kiritilmagan" }) };
    const lines = ["🛒 YANGI VACUNOVA BUYURTMASI", `Raqam: ${order.orderId}`,
      `Mijoz: ${order.customer.firstName || ""} ${order.customer.lastName || ""}`,
      `Telefon: ${order.customer.phone}`, `Manzil: ${order.customer.region || ""}, ${order.customer.city || ""}, ${order.customer.address || ""}`,
      ...order.items.map(x => `• ${x.name} × ${x.qty} — ${(x.price*x.qty).toLocaleString("uz-UZ")} so'm`),
      `Jami: ${Number(order.total).toLocaleString("uz-UZ")} so'm`, `Izoh: ${order.customer.note || "Yo'q"}`];
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method:"POST", headers:{"Content-Type":"application/json"},
      body:JSON.stringify({chat_id:chatId,text:lines.join("\n")})
    });
    const data = await r.json();
    if (!r.ok || !data.ok) return { statusCode:502, body:JSON.stringify({error:"Telegram xabarni yubora olmadi"}) };
    return { statusCode:200, body:JSON.stringify({ok:true,orderId:order.orderId}) };
  } catch { return { statusCode:500, body:JSON.stringify({error:"Server xatosi"}) }; }
};
