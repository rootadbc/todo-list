
AUTHOR
------
YOUR NAME
GitHub:   https://github.com/rootadbc
LinkedIn: https://www.linkedin.com/in/rootadbc
X:        https://x.com/rootadbc

# TODO LIST

A simple browser-based todo list app that organizes todos into projects.
Built with vanilla JavaScript and bundled with Webpack.
This is a project from The Odin Project (JavaScript path).

Live demo: https://rootadbc.github.io/todo-list/
Source: https://github.com/rootadbc/todo-list/

## FEATURES

- Create and delete projects.
- Create todos with a title, description, due date, and priority.
- Create a new project directly from the todo form, or add the todo to an
  existing project.
- Edit and delete todos.
- Mark todos as complete or incomplete. Completed todos show struck-through.
- Collapsible layout:
  - Click a project name to open or close its todos.
  - Click a todo title to show or hide its details (description, due date,
    priority) and its buttons (Mark complete, Edit, Delete).
  - Arrows (right = closed, down = open) show the current state.
- Priorities are color coded: red for high, orange for medium, green for low.
- The project opens automatically after a todo is added to it.
- Data is saved in the browser with localStorage, so it is still there after
  a refresh.

## HOW TO USE

1. Fill in the todo form: choose a project (or "Create new project" and type
   a project title), then add the todo title, description, due date, and
   priority.
2. Click "Add todo".
3. Click a project name to see its todos.
4. Click a todo title to see its details and actions.
5. To edit a todo, click "Edit", change the form values, and click
   "Update todo".

## PROJECT STRUCTURE

todo-list/
├── dist/ Built output from Webpack (deployed to gh-pages)
├── src/
│ ├── index.js App entry point
│ ├── index.html Page template (if kept in src)
│ ├── modules/
│ │ ├── app.js App state: projects array, add/delete/toggle
│ │ │ functions, saving/loading with localStorage
│ │ ├── project.js Factory function that creates project objects
│ │ ├── todo.js Factory function that creates todo objects
│ │ └── ui.js Rendering and event handling (DOM)
│ └── styles/
│ └── style.css Styling
├── webpack.config.js Webpack configuration
├── package.json Dependencies and scripts
└── README.txt Project documentation

## RUN LOCALLY

Requirements: Node.js and npm.

1. Clone the repository:
   git clone https://github.com/rootadbc/todo-list.git
   cd YOUR-REPO-NAME

2. Install dependencies:
   npm install

3. Start the development server:
   npx webpack serve

4. Build for production (output goes to dist/):
   npx webpack

## DEPLOYMENT (GITHUB PAGES)

The built site in dist/ is published from the gh-pages branch.

     git checkout gh-pages
     git merge main --no-edit
     npx webpack
     git add dist -f && git commit -m "Deployment commit"
     git subtree push --prefix dist origin gh-pages
     git checkout main

In the repository settings (Pages), set the source branch to gh-pages.

## TECHNOLOGIES

- JavaScript (ES modules)
- HTML and CSS
- Webpack
- Browser localStorage

## POSSIBLE IMPROVEMENTS

- Escape user input before inserting it into the page.
- Format due dates with a date library such as date-fns.
- Add sorting or filtering by due date and priority.

## LICENSE / CREDITS

Created as a learning project following The Odin Project curriculum.

## License

MIT
