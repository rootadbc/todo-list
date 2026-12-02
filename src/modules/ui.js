// ui.js contains functions that turn project data into visible HTML.

// Import app state and project selection functions
import {
  addProject,
  projects,
  getSelectedProject,
  setSelectedProject,
  addTodoToProject,
  deleteTodoFromProject,
  deleteProject,
} from "./app.js";

// Import project and todo creation functions
import { createProject } from "./project.js";
import { createTodo } from "./todo.js";

// Find the page container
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

         <button
      class="delete-project-button"
      data-project-id="${project.id}"
    >
      Delete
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
          <button
      class="delete-todo-button"
      data-todo-id="${todo.id}"
    >
      Delete
    </button>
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
  // Find a clicked project button
  const projectButton = event.target.closest(".project-button");

  // Handle project selection
  if (projectButton) {
    // Save the clicked project's ID
    setSelectedProject(projectButton.dataset.projectId);

    // Update the display
    renderProjects(projects);
    return;
  }
  
    // Handle project selection
  if (projectButton) {
    // Save the clicked project's ID
    setSelectedProject(projectButton.dataset.projectId);

    // Update the display
    renderProjects(projects);
    return;
  }

  // Find a clicked project delete button
  const projectDeleteButton = event.target.closest(
    ".delete-project-button"
  );

  // Handle project deletion
  if (projectDeleteButton) {
    // Get the project ID to delete
    const projectId = projectDeleteButton.dataset.projectId;

    // Remove the project
    deleteProject(projectId);

    // Clear selection if the deleted project was selected
    if (getSelectedProject()?.id === projectId) {
      setSelectedProject(null);
    }

    // Update the display
    renderProjects(projects);
    return;
  }

 
  // Find a clicked delete button
  const deleteButton = event.target.closest(".delete-todo-button");

  // Stop if the click was not on a delete button
  if (!deleteButton) return;

  // Get the selected project
  const selectedProject = getSelectedProject();

  // Stop if no project is selected
  if (!selectedProject) return;

  // Remove the todo from the selected project
  deleteTodoFromProject(selectedProject.id, deleteButton.dataset.todoId);

  // Update the display
  renderProjects(projects);
});

// Reads the project name and adds a new project
export const handleProjectForm = (event) => {
  // Stop the browser from refreshing the page
  event.preventDefault();

  // Get the project name input
  const input = document.querySelector("#project-name");

  // Remove spaces from the entered name
  const name = input.value.trim();

  // Stop if the name is empty
  if (!name) return;

  // Create and store the new project
  addProject(createProject(name));

  // Clear the input
  input.value = "";

  // Update the display
  renderProjects(projects);
};

// Handle todo form submission
export const handleTodoForm = (event) => {
  // Stop the browser from refreshing the page
  event.preventDefault();

  // Get the selected project
  const selectedProject = getSelectedProject();

  // Stop if no project is selected
  if (!selectedProject) return;

  // Read the form values
  const title = document.querySelector("#todo-title").value.trim();
  const description = document.querySelector("#todo-description").value.trim();
  const dueDate = document.querySelector("#todo-due-date").value;
  const priority = document.querySelector("#todo-priority").value;

  // Stop if the todo title is empty
  if (!title) {
    alert("Please enter a todo title.");
    return;
  }

  // Stop if required fields are empty
  if (!dueDate || !priority) return;

  // Create the todo object
  const todo = createTodo({
    title,
    description,
    dueDate,
    priority,
  });

  // Add the todo to the selected project
  addTodoToProject(selectedProject.id, todo);

  // Clear the form
  document.querySelector("#todo-form").reset();

  // Update the display
  renderProjects(projects);
};
