import { notes, generateId } from "../data.js";

export const createNote = (req, res) => {
  const { title, content } = req.body;

  if (!title) return res.status(400).json({ error: "El título es obligatorio" });

  const newNote = {
    id: generateId(),
    title,
    content
  };

  notes.push(newNote);
  res.json(newNote);
};
