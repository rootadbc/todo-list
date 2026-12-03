# Todo List

A browser todo app that organizes todos into projects. Built with vanilla JavaScript and Webpack for The Odin Project.

**[Live demo](https://rootadbc.github.io/todo-list/)**

## Features

- Create and delete projects.
- Add, edit, delete, and complete todos.
- Set a due date and a priority (color coded).
- Collapsible projects and todos.
- Data is saved in the browser with localStorage.

## Run locally

```bash
git clone [https://github.com/rootadbc/todo-list.git](https://github.com/rootadbc/todo-list.git)
cd todo-list
npm install
npx webpack serve
```

Build for production with `npx webpack`.

## Structure

```text
src/
├── index.js
├── index.html
├── modules/
│   ├── app.js       state and localStorage
│   ├── project.js   project factory
│   ├── todo.js      todo factory
│   └── ui.js        rendering and events
└── styles/style.css
```

## Author

**YOUR FULL NAME** · [GitHub](https://github.com/rootadbc) · [LinkedIn](https://www.linkedin.com/in/rootadbc) · [X](https://x.com/rootadbc)

## License

MIT