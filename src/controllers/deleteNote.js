import { notes } from "../data.js";

export const deleteNote = (req, res) => {
  const id = Number(req.params.id);

  const index = notes.findIndex(n => n.id === id);
  if (index === -1) return res.status(404).json({ error: "Nota no encontrada" });

  notes.splice(index, 1);

  res.json({ message: "Nota eliminada" });
};
