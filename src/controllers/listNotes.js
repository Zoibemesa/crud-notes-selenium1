import { notes } from "../data.js";

export const listNotes = (req, res) => {
  res.json(notes);
};
