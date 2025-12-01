const api = "/notes";

const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");
const btnCreate = document.getElementById("btnCreate");
const notesList = document.getElementById("notesList");

btnCreate.addEventListener("click", async () => {
  const note = {
    title: titleInput.value,
    content: contentInput.value
  };

  await fetch(api, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(note)
  });

  loadNotes();
});

async function loadNotes() {
  const res = await fetch(api);
  const notes = await res.json();

  notesList.innerHTML = "";

  notes.forEach(n => {
    const div = document.createElement("div");
    div.innerHTML = `
      <p><b>${n.title}</b></p>
      <p>${n.content}</p>
      <button id="edit-${n.id}">Editar</button>
      <button id="delete-${n.id}">Eliminar</button>
      <hr/>
    `;

    notesList.appendChild(div);
  });
}

loadNotes();
