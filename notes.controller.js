const fs = require('fs/promises');
const path = require('path');
const chalk = require('chalk');

const notesPath =  path.join(__dirname, 'db.json');


async function addNote(title) {
  // const notes = require('./db.json'); // распарсили файл и получили массив заметок
  const notes = await getNotes(); // распарсили файл и получили массив заметок

  const note = {
    title,
    id: Date.now().toString()
  }

  notes.push(note); // добавили заметку в массив
  
  await fs.writeFile(notesPath, JSON.stringify(notes)); // перезаписали файл новым массивом заметок
  console.log(chalk.cyan('Заметка добавлена'))
}

async function getNotes() {
  const notes = await fs.readFile(notesPath, {encoding: 'utf-8'}); // распарсили файл и получили массив заметок
  return Array.isArray(JSON.parse(notes)) ? JSON.parse(notes) : [];
}

async function printNotes() {
  const notes = await getNotes();
  console.log(chalk.bgBlue('Here is the list of notes: '));  notes.forEach(note => {
    console.log(chalk.blue(note.id, note.title));
  });
}

async function deleteNote(id) {
  const notes = await getNotes();
  const updatedNotes = notes.filter(note => note.id !== id);
  await fs.writeFile(notesPath, JSON.stringify(updatedNotes));
  console.log(chalk.cyan('Заметка удалена'));
}

module.exports = {
    addNote,
    getNotes,
    printNotes,
    deleteNote
};