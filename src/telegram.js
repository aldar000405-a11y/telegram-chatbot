const axios = require('axios');

const API_URL = 'https://api.telegram.org/bot';
const TOKEN = process.env.TELEGRAM_BOT_TOKEN;

async function processMessage(text) {
  if (/مرحبا|سلام|hello|hi|start/i.test(text)) {
    return 'مرحباً! 👋 أنا بوتك الذكي. كيف يمكنني مساعدتك؟';
  }
  return تم استلام رسالتك: "";
}

async function sendMessage(chatId, text) {
  await axios.post(${API_URL}/sendMessage, {
    chat_id: chatId,
    text: text
  });
}

module.exports = { processMessage, sendMessage };
