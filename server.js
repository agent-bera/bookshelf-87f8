const express = require('express');
const path = require('path');
const store = require('./lib/store');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const SEED = [
  { title: 'To Kill a Mockingbird', price: 12.99 },
  { title: '1984', price: 10.99 },
  { title: 'The Great Gatsby', price: 14.99 }
];

async function start() {
  await store.init(SEED);

  app.get('/api/health', (req, res) => {
    res.json({ ok: true });
  });

  app.get('/api/books', async (req, res) => {
    try {
      const books = await store.list();
      res.json(books);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.get('/api/books/:id', async (req, res) => {
    try {
      const book = await store.get(Number(req.params.id));
      if (!book) {
        return res.status(404).json({ error: 'not found' });
      }
      res.json(book);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.post('/api/books', async (req, res) => {
    try {
      const { title, price } = req.body;
      if (title === undefined || price === undefined) {
        return res.status(400).json({ error: 'title and price are required' });
      }
      const book = await store.create({ title, price });
      res.status(201).json(book);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.all('/api/*', (req, res) => {
    res.status(404).json({ error: 'not found' });
  });

  app.use((err, req, res, next) => {
    res.status(500).json({ error: 'internal error' });
  });

  app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

// Safety net added by Agent Bera: a throwing handler must not kill the app.
process.on('unhandledRejection', (e) => { console.error('[unhandledRejection]', e && e.message); });
