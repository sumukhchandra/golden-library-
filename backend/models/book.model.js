const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    author: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    coverImage: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    genre: {
        type: String,
        required: true,
    },
    publisher: {
        type: String,
        required: true,
    },
    publishedDate: {
        type: Date,
        required: true,
    },
    pages: {
        type: Number,
        required: true,
    },
    language: {
        type: String,
        required: true,
    },
    isbn: {
        type: String,
        required: true,
        unique: true,
    },
    rating: {
        type: Number,
        default: 0,
    },
    reviews: [
        {
            userId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'User',
            },
            rating: Number,
            comment: String,
        },
    ],
    filePath: {
        type: String,
        required: false, // Not required if book is not uploaded as a file
    },
    bookType: {
        type: String,
        required: true,
    },
    isPublished: {
        type: Boolean,
        default: false,
    },
});

const Book = mongoose.model('Book', bookSchema);

module.exports = Book;