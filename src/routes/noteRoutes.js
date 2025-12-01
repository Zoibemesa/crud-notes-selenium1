import { Router } from "express";
import { createNote } from "../controllers/createNote.js";
import { listNotes } from "../controllers/listNotes.js";
import { updateNote } from "../controllers/updateNote.js";
import { deleteNote } from "../controllers/deleteNote.js";
import { getNoteById } from "../controllers/getNoteById.js";

const router = Router();

router.get("/", listNotes);
router.get("/:id", getNoteById);
router.post("/", createNote);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);

export default router;
