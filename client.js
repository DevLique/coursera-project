const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

// Task 10: Get all books using async callback function
async function getAllBooks() {
  try {
    const response = await axios.get(`${BASE_URL}/books`);
    console.log('Task 10 - All Books (Async/Await):');
    console.log(JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// Task 11: Search by ISBN using Promises
function getBookByISBN(isbn) {
  return axios.get(`${BASE_URL}/isbn/${isbn}`)
    .then(response => {
      console.log('\nTask 11 - Book by ISBN (Promises):');
      console.log(JSON.stringify(response.data, null, 2));
      return response.data;
    })
    .catch(error => {
      console.error('Error:', error.message);
    });
}

// Task 12: Search by Author using async/await
async function getBooksByAuthor(author) {
  try {
    const response = await axios.get(`${BASE_URL}/author/${author}`);
    console.log('\nTask 12 - Books by Author (Async/Await):');
    console.log(JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// Task 13: Search by Title using async/await
async function getBooksByTitle(title) {
  try {
    const response = await axios.get(`${BASE_URL}/title/${title}`);
    console.log('\nTask 13 - Books by Title (Async/Await):');
    console.log(JSON.stringify(response.data, null, 2));
    return response.data;
  } catch (error) {
    console.error('Error:', error.message);
  }
}

// Run all tasks
async function runAllTasks() {
  console.log('=== Running Node.js Client Tasks ===\n');
  
  await getAllBooks();
  await getBookByISBN('978-0-123456-54-0');
  await getBooksByAuthor('Jane Austen');
  await getBooksByTitle('Pride');
  
  console.log('\n=== All tasks completed ===');
}

// Execute if run directly
if (require.main === module) {
  runAllTasks();
}

module.exports = {
  getAllBooks,
  getBookByISBN,
  getBooksByAuthor,
  getBooksByTitle
};
