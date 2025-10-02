const notesContainer = document.querySelector(".notes-container");
const createBtn = document.querySelector(".btn");

// load notes from localStorage on page load
window.addEventListener("load", () => {
    const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    savedNotes.forEach(noteText => {
        createNote(noteText);
    });
});

// function to create a note
function createNote(text = "") {
    let note = document.createElement("div");
    note.className = "input-box";

    // textarea
    let textArea = document.createElement("textarea");
    textArea.value = text;  // restore text if provided
    textArea.placeholder = "Write your note here...";

    // trash icon
    let trashIcon = document.createElement("i");
    trashIcon.className = "fa-solid fa-trash";

    // append
    note.appendChild(textArea);
    note.appendChild(trashIcon);
    notesContainer.appendChild(note);

    // save on typing
    textArea.addEventListener("input", saveNotes);

    // delete note
    trashIcon.addEventListener("click", () => {
        note.remove();
        saveNotes();
    });
}

// create note when button clicked
createBtn.addEventListener("click", () => {
    createNote();
    saveNotes();
});

// save all notes to localStorage
function saveNotes() {
    const notes = [];
    document.querySelectorAll(".input-box textarea").forEach(textArea => {
        notes.push(textArea.value);
    });
    localStorage.setItem("notes", JSON.stringify(notes));
}
