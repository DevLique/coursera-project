const express = require('express');
const jwt = require('jsonwebtoken');
const session = require('express-session');

const app = express();
const PORT = 5000;
const SECRET_KEY = 'your-secret-key';

// Middleware
app.use(express.json());
app.use(session({
  secret: 'session-secret',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false }
}));

// Sample book data
let books = {
  1: { isbn: "978-0-123456-47-2", author: "Chinua Achebe", title: "Things Fall Apart", reviews: {} },
  2: { isbn: "978-0-123456-48-9", author: "Hans Christian Andersen", title: "Fairy tales", reviews: {} },
  3: { isbn: "978-0-123456-49-6", author: "Dante Alighieri", title: "The Divine Comedy", reviews: {} },
  4: { isbn: "978-0-123456-50-2", author: "Unknown", title: "The Epic Of Gilgamesh", reviews: {} },
  5: { isbn: "978-0-123456-51-9", author: "Unknown", title: "The Book Of Job", reviews: {} },
  6: { isbn: "978-0-123456-52-6", author: "Unknown", title: "One Thousand and One Nights", reviews: {} },
  7: { isbn: "978-0-123456-53-3", author: "Unknown", title: "Nj\u00e1l's Saga", reviews: {} },
  8: { isbn: "978-0-123456-54-0", author: "Jane Austen", title: "Pride and Prejudice", reviews: {} },
  9: { isbn: "978-0-123456-55-7", author: "Honor\u00e9 de Balzac", title: "Le P\u00e8re Goriot", reviews: {} },
  10: { isbn: "978-0-123456-56-4", author: "Samuel Beckett", title: "Molloy, Malone Dies, The Unnamable", reviews: {} }
};

// Users storage
let users = {};

// Task 1: Get all books
app.get('/books', (req, res) => {
  res.json(books);
});

// Task 2: Get book by ISBN
app.get('/isbn/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  const book = Object.values(books).find(b => b.isbn === isbn);
  if (book) {
    res.json(book);
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});

// Task 3: Get books by author
app.get('/author/:author', (req, res) => {
  const author = req.params.author;
  const booksByAuthor = Object.values(books).filter(b => 
    b.author.toLowerCase() === author.toLowerCase()
  );
  if (booksByAuthor.length > 0) {
    res.json(booksByAuthor);
  } else {
    res.status(404).json({ message: "No books found by this author" });
  }
});

// Task 4: Get books by title
app.get('/title/:title', (req, res) => {
  const title = req.params.title;
  const booksByTitle = Object.values(books).filter(b => 
    b.title.toLowerCase().includes(title.toLowerCase())
  );
  if (booksByTitle.length > 0) {
    res.json(booksByTitle);
  } else {
    res.status(404).json({ message: "No books found with this title" });
  }
});

// Task 5: Get book review
app.get('/review/:isbn', (req, res) => {
  const isbn = req.params.isbn;
  const book = Object.values(books).find(b => b.isbn === isbn);
  if (book) {
    res.json(book.reviews);
  } else {
    res.status(404).json({ message: "Book not found" });
  }
});

// Task 6: Register new user
app.post('/register', (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.status(400).json({ message: "Username and password required" });
  }
  
  if (users[username]) {
    return res.status(409).json({ message: "User already exists" });
  }
  
  users[username] = { password };
  res.status(201).json({ message: "User registered successfully" });
});

// Task 7: Login as registered user
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.status(400).json({ message: "Username and password required" });
  }
  
  if (!users[username] || users[username].password !== password) {
    return res.status(401).json({ message: "Invalid credentials" });
  }
  
  const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: '1h' });
  req.session.username = username;
  req.session.token = token;
  
  res.json({ message: "Login successful", token });
});

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1] || req.session.token;
  
  if (!token) {
    return res.status(401).json({ message: "Access token required" });
  }
  
  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) {
      return res.status(403).json({ message: "Invalid or expired token" });
    }
    req.user = user;
    next();
  });
};

// Task 8: Add/Modify book review (authenticated users only)
app.put('/auth/review/:isbn', authenticateToken, (req, res) => {
  const isbn = req.params.isbn;
  const { review } = req.body;
  const username = req.user.username;
  
  if (!review) {
    return res.status(400).json({ message: "Review text required" });
  }
  
  const book = Object.values(books).find(b => b.isbn === isbn);
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }
  
  book.reviews[username] = review;
  res.json({ message: "Review added/updated successfully", reviews: book.reviews });
});

// Task 9: Delete book review (authenticated users only)
app.delete('/auth/review/:isbn', authenticateToken, (req, res) => {
  const isbn = req.params.isbn;
  const username = req.user.username;
  
  const book = Object.values(books).find(b => b.isbn === isbn);
  if (!book) {
    return res.status(404).json({ message: "Book not found" });
  }
  
  if (!book.reviews[username]) {
    return res.status(404).json({ message: "Review not found" });
  }
  
  delete book.reviews[username];
  res.json({ message: "Review deleted successfully", reviews: book.reviews });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
