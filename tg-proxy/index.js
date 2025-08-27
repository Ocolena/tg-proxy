import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

app.post("/sendToTelegram", async (req, res) => {
  try {
    const BOT_TOKEN = process.env.BOT_TOKEN; // токен спрятан на сервере
    const { chat_id, text } = req.body;

    const tgRes = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id, text })
    });

    const data = await tgRes.json();
    res.status(200).json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Ошибка отправки" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Сервер запущен на порту ${PORT}`));
