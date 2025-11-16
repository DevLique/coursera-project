# Book Shop REST API Project

This project implements a complete book shop REST API with user authentication and review management.

## Installation

```bash
npm install
```

## Running the Server

```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### General Users (No Authentication Required)

1. **Get all books** - `GET /books`
2. **Get book by ISBN** - `GET /isbn/:isbn`
3. **Get books by author** - `GET /author/:author`
4. **Get books by title** - `GET /title/:title`
5. **Get book reviews** - `GET /review/:isbn`
6. **Register new user** - `POST /register`
7. **Login** - `POST /login`

### Registered Users (Authentication Required)

8. **Add/Modify review** - `PUT /auth/review/:isbn`
9. **Delete review** - `DELETE /auth/review/:isbn`

## Testing with cURL

### Task 1: Get all books
```bash
curl http://localhost:5000/books
```

### Task 2: Get book by ISBN
```bash
curl http://localhost:5000/isbn/978-0-123456-54-0
```

### Task 3: Get books by author
```bash
curl http://localhost:5000/author/Jane%20Austen
```

### Task 4: Get books by title
```bash
curl http://localhost:5000/title/Pride
```

### Task 5: Get book reviews
```bash
curl http://localhost:5000/review/978-0-123456-54-0
```

### Task 6: Register new user
```bash
curl -X POST http://localhost:5000/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"password123"}'
```

### Task 7: Login
```bash
curl -X POST http://localhost:5000/login \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"password123"}'
```

### Task 8: Add/Modify review (use token from login)
```bash
curl -X PUT http://localhost:5000/auth/review/978-0-123456-54-0 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"review":"Excellent book!"}'
```

### Task 9: Delete review
```bash
curl -X DELETE http://localhost:5000/auth/review/978-0-123456-54-0 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Node.js Client (Tasks 10-13)

Run the Node.js client to test async/await and Promises:

```bash
node client.js
```

This will execute:
- Task 10: Get all books (async/await)
- Task 11: Search by ISBN (Promises)
- Task 12: Search by Author (async/await)
- Task 13: Search by Title (async/await)

## Project Structure

```
.
├── index.js       # Express server with all API endpoints
├── client.js      # Node.js client using axios with async/await and Promises
├── package.json   # Project dependencies
└── README.md      # This file
```
