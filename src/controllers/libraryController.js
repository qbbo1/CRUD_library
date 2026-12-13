const { ObjectId } = require("mongodb");
const libraryModel = require("../models/libraryModel");

async function index(req, res) {
    const books = await libraryModel.getAllBooks();
    res.render("pages/index", { books });
}
async function newBookForm(req, res) {
    res.render("pages/newBook");
}
async function newBook(req, res) {
    const { title, author, releaseYear, description, status } = req.body;
    await libraryModel.addBook({
        title,
        author,
        releaseYear,
        description,
        status,
    });
    res.redirect("/");
}
async function editBookForm(req, res) {
    const { id } = req.params;
    const book = ObjectId.isValid(id)
        ? await libraryModel.getBookById(id)
        : null;

    if (!book) res.status(404).send("Nie znaleziono książki");
    res.render("pages/editBook", { book });
}
async function editBook(req, res) {
    const { title, author, releaseYear, description, status } = req.body;
    const { id } = req.params;
    if (!ObjectId.isValid(id)) res.status(404).send("Nie znaleziono książki");

    await libraryModel.editBook(id, {
        title,
        author,
        releaseYear,
        description,
        status,
    });
    res.redirect("/");
}
async function deleteBook(req, res) {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) res.status(404).send("Nie znaleziono książki");

    await libraryModel.deleteBook(id);
    res.redirect("/");
}
async function showBookDetails(req, res) {
    const { id } = req.params;
    const book = ObjectId.isValid(id)
        ? await libraryModel.getBookById(id)
        : null;
    if (!book) res.status(404).send("Nie znaleziono książki");

    res.render("pages/bookDetails", { book });
}

module.exports = {
    index,
    newBookForm,
    newBook,
    editBookForm,
    editBook,
    deleteBook,
    showBookDetails,
};
