// display code will be here
// We keep display code , seperate from data code
// ui.js - will contains function that turn our project data into visible HTML

import { addProject, projects , getSelectedProject, setSelectedProject } from "./app.js";
import { createProject } from "./project.js";

// find the page container
const app = document.querySelector("#app");

// Turn the projects array into visible HTML
export const renderProjects = (projects) => {
  // Get the currently selected project
  const selectedProject = getSelectedProject();

  // Start with empty HTML
  let html = "";

  // Loop through every project
  for (const project of projects) {
    // Check if this project is selected
    const isSelected = project.id === selectedProject?.id;

    // Add a clickable project button
    html += `
      <h2>
        <button
          class="project-button ${isSelected ? "selected" : ""}"
          data-project-id="${project.id}"
        >
          ${project.name}
        </button>
      </h2>
      <ul>
    `;

    // Loop through this project's todos
    for (const todo of project.todos) {
      // Add the todo to the list
      html += `
        <li>
          <strong>${todo.title}</strong>
          <p>${todo.description}</p>
          <p>Due: ${todo.dueDate}</p>
          <p>Priority: ${todo.priority}</p>
        </li>
      `;
    }

    // Close the todo list
    html += "</ul>";
  }

  // Display the HTML inside #app
  app.innerHTML = html;
};

// Listen for clicks inside #app
app.addEventListener("click", (event) => {
  // Find the clicked project button
  const button = event.target.closest(".project-button");

  // Stop if the click was not on a project button
  if (!button) return;

  // Save the clicked project's ID
  setSelectedProject(button.dataset.projectId);

  // Update the display
  renderProjects(projects);
});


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
