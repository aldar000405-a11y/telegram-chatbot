const express = require('express');
const db = require('./database');
const telegram = require('./telegram');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/webhook', async (req, res) => {
  res.status(200).json({ ok: true });

  try {
    const update = req.body;
    if (!update.message) return;

    const chatId = update.message.chat.id;
    const text = update.message.text || '';

    await db.query(
      'INSERT INTO messages (chat_id, message, direction) VALUES (, , )',
      [chatId, text, 'incoming']
    );

    setImmediate(async () => {
      try {
        const reply = await telegram.processMessage(text);
        await telegram.sendMessage(chatId, reply);
        await db.query(
          'INSERT INTO messages (chat_id, message, direction) VALUES (, , )',
          [chatId, reply, 'outgoing']
        );
      } catch (err) {
        console.error('Reply error:', err);
      }
    });

  } catch (error) {
    console.error('Webhook error:', error);
  }
});

async function initDB() {
  await db.query(
    CREATE TABLE IF NOT EXISTS messages (
      id SERIAL PRIMARY KEY,
      chat_id BIGINT NOT NULL,
      message TEXT NOT NULL,
      direction VARCHAR(10) NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    )
  );
}

async function start() {
  await initDB();
  app.listen(PORT, '0.0.0.0', () => {
    console.log(Server running on port );
  });
}

start().catch(console.error);
