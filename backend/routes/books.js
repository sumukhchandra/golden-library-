const router = require('express').Router();
let Book = require('../models/book.model');
const multer = require('multer');
const path = require('path');

// Configure Multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Files will be stored in the 'uploads' directory
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname); // Unique filename
  },
});

const upload = multer({ storage: storage });

router.route('/').get((req, res) => {
  Book.find()
    .then(books => res.json(books))
    .catch(err => res.status(400).json('Error: ' + err));
});

// New endpoint for uploading a book file with details
router.route('/upload').post(upload.single('bookFile'), (req, res) => {
  const title = req.body.title;
  const author = req.body.author || 'Unknown'; // Default author if not provided
  const description = req.body.description || 'No description provided.';
  const price = Number(req.body.price) || 0;
  const imageUrl = req.body.imageUrl || '/images/default-cover.jpg'; // Default cover image
  const genre = req.body.genre || 'General';
  const publisher = req.body.publisher || 'Self-Published';
  const publishedDate = req.body.publishedDate ? Date.parse(req.body.publishedDate) : new Date();
  const pages = Number(req.body.pages) || 0;
  const language = req.body.language || 'English';
  const isbn = req.body.isbn || 'N/A';
  const bookType = req.body.bookType;
  const isPublished = req.body.isPublished === 'true'; // Convert string to boolean
  const filePath = req.file ? req.file.path : null; // Path to the uploaded file

  if (!req.file) {
    return res.status(400).json('Error: No file uploaded.');
  }

  const newBook = new Book({
    title,
    author,
    description,
    price,
    imageUrl,
    genre,
    publisher,
    publishedDate,
    pages,
    language,
    isbn,
    filePath,
    bookType,
    isPublished,
  });

  newBook.save()
    .then(() => res.json('Book uploaded and added!'))
    .catch(err => res.status(400).json('Error: ' + err));
});

// Existing /add route, updated to include new fields
router.route('/add').post((req, res) => {
  const title = req.body.title;
  const author = req.body.author;
  const description = req.body.description;
  const price = Number(req.body.price);
  const imageUrl = req.body.imageUrl;
  const genre = req.body.genre;
  const publisher = req.body.publisher;
  const publishedDate = req.body.publishedDate ? Date.parse(req.body.publishedDate) : new Date();
  const pages = Number(req.body.pages);
  const language = req.body.language;
  const isbn = req.body.isbn;
  const bookType = req.body.bookType;
  const isPublished = req.body.isPublished === 'true';

  const newBook = new Book({
    title,
    author,
    description,
    price,
    imageUrl,
    genre,
    publisher,
    publishedDate,
    pages,
    language,
    isbn,
    bookType,
    isPublished,
  });

  newBook.save()
    .then(() => res.json('Book added!'))
    .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/:id').get((req, res) => {
  Book.findById(req.params.id)
    .then(book => res.json(book))
    .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/:id').delete((req, res) => {
  Book.findByIdAndDelete(req.params.id)
    .then(() => res.json('Book deleted.'))
    .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/update/:id').post((req, res) => {
  Book.findById(req.params.id)
    .then(book => {
      book.title = req.body.title;
      book.author = req.body.author;
      book.description = req.body.description;
      book.price = Number(req.body.price);
      book.imageUrl = req.body.imageUrl;
      book.genre = req.body.genre;
      book.publisher = req.body.publisher;
      book.publishedDate = req.body.publishedDate ? Date.parse(req.body.publishedDate) : new Date();
      book.pages = Number(req.body.pages);
      book.language = req.body.language;
      book.isbn = req.body.isbn;
      book.bookType = req.body.bookType;
      book.isPublished = req.body.isPublished === 'true';

      book.save()
        .then(() => res.json('Book updated!'))
        .catch(err => res.status(400).json('Error: ' + err));
    })
    .catch(err => res.status(400).json('Error: ' + err));
});

module.exports = router;