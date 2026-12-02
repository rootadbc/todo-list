import "./styles/style.css";
import { createProject } from "./modules/project.js";
import { createTodo } from "./modules/todo.js";
import { addProject, projects } from "./modules/app.js";
import { renderProjects, handleProjectForm } from "./modules/ui.js";

const home = createProject("Book");

const todo = createTodo({
  title: "Read 3 Books",
  description: " I have to read: Book1, Book2, Book3",
  dueDate: "2026-12-30",
  priority: "High",
});

home.todos.push(todo);
// places the todo inside the project's array

addProject(home);

renderProjects(projects);

//console.log(projects);

document.querySelector("#project-form").addEventListener("submit", (event) => {
  handleProjectForm(event, addProject, renderProjects, projects);
});
