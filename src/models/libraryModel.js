const { ObjectId } = require("mongodb");
const { getDB } = require("../data/connection");

function collection() {
    return getDB().collection("library");
}
function getAllBooks() {
    return collection().find().toArray();
}
function getBookById(id) {
    return collection().findOne({ _id: new ObjectId(id) });
}
function addBook(book) {
    return collection().insertOne(book);
}
function editBook(id, book) {
    return collection().updateOne({ _id: new ObjectId(id) }, { $set: book });
}
function deleteBook(id) {
    return collection().deleteOne({ _id: new ObjectId(id) });
}

module.exports = { getAllBooks, getBookById, addBook, editBook, deleteBook };
