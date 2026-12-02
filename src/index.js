// Import the stylesheet
import "./styles/style.css";

// Import UI functions from the UI module
import {
  renderProjects,
  handleProjectForm,
  handleTodoForm,
  handleProjectDropdownChange,
} from "./modules/ui.js";

// Import app state functions
import { addProject, projects } from "./modules/app.js";

// Import project and todo creation functions
import { createProject } from "./modules/project.js";
import { createTodo } from "./modules/todo.js";

// Create a sample project
const home = createProject("Book");

// Create a sample todo
const todo = createTodo({
  title: "Read 3 Books",
  description: " I have to read: Book1, Book2, Book3",
  dueDate: "2026-12-30",
  priority: "High",
});

// Add the todo to the sample project
home.todos.push(todo);

// Add the sample project to the app
addProject(home);

// Display the projects and todos
renderProjects(projects);

// Handle new projects submitted through the project form
document
  .querySelector("#project-form")
  .addEventListener("submit", handleProjectForm);

// Handle new todos submitted through the todo form
document
  .querySelector("#todo-form")
  .addEventListener("submit", handleTodoForm);

// Show or hide the new project input when the dropdown changes
document
  .querySelector("#todo-project")
  .addEventListener("change", handleProjectDropdownChange);