import { notes } from "../data.js";

export const getNoteById = (req, res) => {
  const id = Number(req.params.id);
  const note = notes.find(n => n.id === id);

  if (!note) return res.status(404).json({ error: "Nota no encontrada" });

  res.json(note);
};
