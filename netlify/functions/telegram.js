exports.handler = async (event) => {
  const data = JSON.parse(event.body);

  const message = `
📋 New Application

👤 Name: ${data.firstName} ${data.lastName}
📧 Email: ${data.email}
📞 Phone: ${data.phone}
🌍 Country: ${data.country}
`;

  const url = https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage;

  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: process.env.TELEGRAM_CHAT_ID,
      text: message
    })
  });

  return {
    statusCode: 200,
    body: JSON.stringify({ ok: true })
  };
};