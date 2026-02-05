import { Router } from "express";
import { aggregateFilterAndSort, aggregateJoinBooksLogs, aggregateProjectFields, aggregateUnwindGenres, deleteBooksBeforeYear, excludeSpecificGenres, findBookByTitle, findBooksBetweenYears, findByGenre, findYearAsInteger, getBooksSkipLimit, insertBook, insertBookWithUniqueIndex, insertManyBooks, updateBookYear } from "./books.service.js";

const router = Router();

router.post("/books", async (req, res, next) => {
  const result = await insertBook(req.body);
  return res.status(201).json({ message: "created", result });
});

router.post("/books/index", async (req, res, next) => {
  const result = await insertBookWithUniqueIndex(req.body);
  return res.status(201).json({ message: "created with unique index", result });
});

router.post("/books/batch", async (req, res) => {
  const result = await insertManyBooks(req.body);
  return res.status(201).json({ message: "Books added", result });
});

router.patch("/books/title", async (req, res) => {
  const result = await updateBookYear(req.body.title);
  return res.status(200).json({ message: "Updated successfully", result });
});

router.get("/books/search-title", async (req, res) => {
  const result = await findBookByTitle(req.query.title);
  return res.status(200).json(result);
});

router.get("/books/year", async (req, res) => {
  const { from, to } = req.query;
  const result = await findBooksBetweenYears(from, to);
  return res.status(200).json(result);
});

router.get("/books/genre", async (req, res) => {
  const result = await findByGenre(req.query.genre);
  return res.status(200).json(result);
});

router.get("/books/skip-limit", async (req, res) => {
  const result = await getBooksSkipLimit();
  return res.status(200).json(result);
});

router.get("/books/year-integer", async (req, res) => {
  const result = await findYearAsInteger();
  return res.status(200).json(result);
});

router.get("/books/exclude-genres", async (req, res) => {
  const result = await excludeSpecificGenres();
  return res.status(200).json(result);
});

router.get("/books/before-year", async (req, res) => {
  const result = await deleteBooksBeforeYear(req.query.year);
  return res.status(200).json({ message: "Deleted successfully", result });
});

router.get("/books/aggregate1", async (req, res) => {
  const result = await aggregateFilterAndSort();
  return res.status(200).json(result);
});

router.get("/books/aggregate2", async (req, res) => {
  const result = await aggregateProjectFields();
  return res.status(200).json(result);
});

router.get("/books/aggregate3", async (req, res) => {
  const result = await aggregateUnwindGenres();
  return res.status(200).json(result);
});

router.get("/books/aggregate4", async (req, res) => {
  const result = await aggregateJoinBooksLogs();
  return res.status(200).json(result);
});
export default router;