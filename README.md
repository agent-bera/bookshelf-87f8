# bookshelf

Built with Agent Bera on BERAHOST from the prompt:

> A tiny test app: a single page listing three sample books with title and price, and an API to list and add books.

## API

- `GET /api/health`
- `GET /api/books`
- `POST /api/books`
- `GET /api/books/1`

## Run

```
npm install
npm start
```

The server listens on `process.env.PORT`. Data is stored in Postgres when DATABASE_URL is set, otherwise in memory (resetting on restart).
