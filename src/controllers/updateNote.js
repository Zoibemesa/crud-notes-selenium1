import { notes } from "../data.js";

export const updateNote = (req, res) => {
  const id = Number(req.params.id);
  const { title, content } = req.body;

  const index = notes.findIndex(n => n.id === id);
  if (index === -1) return res.status(404).json({ error: "Nota no existe" });

  notes[index] = {
    id,
    title: title || notes[index].title,
    content: content || notes[index].content
  };

  res.json(notes[index]);
};
