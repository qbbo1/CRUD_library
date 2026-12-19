const { ObjectId } = require("mongodb");
const { getDB } = require("../data/connection");

function collection() {
    return getDB().collection("library");
}
function getAllBooks() {
    return collection().find().toArray();
}
function getAllBooks(status) {
    const query = status ? { status } : {};
    return collection().find(query).toArray();
}
function getAllBooks(status, search) {
    const query = {};

    if (status) query.status = status;
    if (search) query.title = { $regex: search, $options: "i" };

    return collection().find(query).toArray();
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
