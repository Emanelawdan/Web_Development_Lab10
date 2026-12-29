const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

const bookSchema = new mongoose.Schema({
    title: { type: String, required: true },
    author: { type: String, required: true },
    year: Number
});

const Book = mongoose.model("Book", bookSchema);

app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "ok" });
});

app.get("/books", async (req, res) => {
    const books = await Book.find();
    res.json(books);
});

app.get("/books/:id", async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({
            message: "Invalid book ID"
        });
    }

    const book = await Book.findById(req.params.id);

    if (!book) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    res.json(book);
});

app.post("/books", async (req, res) => {
    const { title, author, year } = req.body;

    if (!title || !author) {
        return res.status(400).json({
            message: "Title and author are required"
        });
    }

    const book = await Book.create({ title, author, year });
    res.status(201).json(book);
});

app.delete("/books/:id", async (req, res) => {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    res.json({ message: "Book deleted" });
});

module.exports = app;