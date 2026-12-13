const express = require("express");

const router = express.Router();
const libraryController = require("../controllers/libraryController");

router.get("/", libraryController.index);
router.get("/books/new", libraryController.newBookForm);
router.post("/books/new", libraryController.newBook);
router.get("/books/:id/edit", libraryController.editBookForm);
router.post("/books/:id/edit", libraryController.editBook);
router.post("/books/:id/delete", libraryController.deleteBook);
router.get("/books/:id", libraryController.showBookDetails);

module.exports = router;
