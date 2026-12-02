// display code will be here
// We keep display code , seperate from data code
// ui.js - will contains function that turn our project data into visible HTML

import { addProject, projects } from "./app";
import { createProject } from "./project";

// find the page container
const app = document.querySelector("#app");

// function that receives the projects array
export const renderProjects = (projects) => {
  let html = "";

  // loop through every project
  for (const project of projects) {
    html += `<h2>${project.name}</h2><ul>`;

    // loop through every todo inside this project
    for (const todo of project.todos) {
      html += `
            <li>
            
            <strong>${todo.title}</strong>
            <p>${todo.description}</p>
            <p>Due: ${todo.dueDate}</p>
            <p>Priority: ${todo.priority}</p>

            
            
            </li>`;
    }

    // close the todo list.
    html += "</ul>";
  }

  app.innerHTML = html;
};

// Reads the project name and adds a new project.
export const handleProjectForm = (
  event,
  addProject,
  renderProjects,
  projects,
) => {
  event.preventDefault();

  const input = document.querySelector("#project-name");
  const name = input.value.trim();

  if (!name) return;

  addProject(createProject(name));

  input.value = "";
  renderProjects(projects);
};
