const yargs = require('yargs/yargs');
const { hideBin } = require('yargs/helpers');
const pkg = require('./package.json');
const { demandOption } = require('yargs');
const {addNote,printNotes,deleteNote} = require('./notes.controller');

yargs(hideBin(process.argv))
  .command({
    command: 'add',
    describe: 'Add new note to list',
    builder: {
      title: {
        type: 'string',
        describe: 'Note title',
        demandOption: true
      }
    },
    handler: ({ title }) => { // Обработали консольную команду -> вызвали соответствующий контроллер -> вызвали соответствующую функцию
      addNote(title);
    }
  })
  .command({
    command: 'list',
    describe: 'List all notes',
    async handler() {
      printNotes()
    }
  })

  .command({
    command: 'remove',
    describe: 'Remove a note by id',
    builder: {
      id: {
        type: 'string',
        describe: 'Note ID',
        demandOption: true
      }
    },
    async handler({ id }) {
      deleteNote(id)
    }
  })

  .version(pkg.version)
  .demandCommand(1, 'Введите команду')
  .help()
  .argv;