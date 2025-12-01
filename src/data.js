export let notes = [
  { id: 1, title: "Primera nota", content: "Contenido inicial" }
];

export function generateId() {
  return notes.length > 0 ? notes[notes.length - 1].id + 1 : 1;
}
