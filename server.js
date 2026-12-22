const express = require('express');
const cards = require('./cards');

const types = [...new Set(cards.map(c => c.type))];

const CONFIG = {
  port: 3000,
  cardsAmount: {
    [types[0]]: 2, // Пространственно-временные
    [types[1]]: 3, // Триггерные
    [types[2]]: 2, // Ментальные
  },
};

const app = express();

/** GET / — отправляет HTML-страницу приложения (index.html). */
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

function shuffle(arr) {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * @typedef {Object} Card
 * @property {string} type Категория карточки.
 * @property {string} title Название карточки.
 * @property {string} description Описание карточки.
 */

/**
 * @typedef {Object} CardGroup
 * @property {string} type Название категории.
 * @property {Card[]} cards Случайные карточки этой категории.
 */

/** GET /cards — отправляет группы карточек в порядке из config.cardsAmount. */
app.get('/cards', (req, res) => {
  /** @type {CardGroup[]} */
  const selected = Object.entries(CONFIG.cardsAmount).map(([type, amount]) => {
    const ofType = cards.filter(c => c.type === type);
    return { type, cards: shuffle(ofType).slice(0, amount) };
  });
  res.json(selected);
});

app.listen(CONFIG.port, () => {
  const url = `http://localhost:${CONFIG.port}`;
  console.log(`Server running on ${url}`);
  require('child_process').exec(`open ${url}`);
});
