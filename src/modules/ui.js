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
  getProjectById,
  toggleTodoCompletion,
} from "./app.js";

// Import project and todo creation functions
import { createProject } from "./project.js";
import { createTodo } from "./todo.js";


// Convert dangerous HTML characters into safe text
const escapeHtml = (value) => {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
};

// Find the page container
const app = document.querySelector("#app");

// Store the ID of the todo being edited
let editingTodoId = null;

// Store the ID of the project containing the todo being edited
let editingProjectId = null;

// Turn the projects array into visible HTML
export const renderProjects = (projects) => {
  // Get the currently selected project
  const selectedProject = getSelectedProject();

    // Decide which projects to display:
  // if one is selected, show only it; otherwise show them all
  const visibleProjects = selectedProject ? [selectedProject] : projects;

  // Start with empty HTML
  let html = "";

  // Only when filtering, add a button so the user can go back
  if (selectedProject) {
    html += `<button class="show-all-button">Show all projects</button>`;
  }

  // Loop through only the projects we decided to show
  for (const project of visibleProjects) {

    // Check if this project is selected
    const isSelected = project.id === selectedProject?.id;

    // Add a clickable project button
    html += `
      <h2>
        <span
          class="project-title ${isSelected ? "selected" : ""}"
          data-project-id="${project.id}">
          ${escapeHtml(project.name)}
        </span>

        <button
          class="delete-project-button"
          data-project-id="${project.id}"
          aria-label="Delete project">
          <svg
            class="delete-icon"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2" >
            <path d="M3 6h18" />
            <path d="M8 6V4h8v2" />
            <path d="M19 6l-1 14H6L5 6" />
            <path d="M10 11v6" />
            <path d="M14 11v6" />
          </svg>
        </button>
      
      </h2>
    
     <ul>`;

    // Loop through this project's todos
    for (const todo of project.todos) {
      // Add the todo to the list
      html += `
        
        <li class="${todo.completed ? "completed-todo" : ""}">
          
          <strong>${todo.title}</strong>
          <p>${todo.description}</p>
          <p>Due: ${todo.dueDate}</p>
          <p>Priority: ${todo.priority}</p>

          <button
            class="toggle-todo-button"
            data-todo-id="${todo.id}"
            data-project-id="${project.id}" >
            ${todo.completed ? "Mark incomplete" : "Mark complete"}
          </button>

          <button
            class="edit-todo-button"
            data-todo-id="${todo.id}"
            data-project-id="${project.id}">
            Edit
          </button>

          <button
            class="delete-todo-button"
            data-todo-id="${todo.id}"
            data-project-id="${project.id}">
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

  // Keep the project dropdown updated
  renderProjectOptions();
};

// Fill the todo form's project dropdown
export const renderProjectOptions = () => {
  // Get the dropdown
  const dropdown = document.querySelector("#todo-project");

  // Keep the first two options
  let html = `
    <option value="">Select project</option>
    <option value="new">Create new project</option>
  `;

  // Add every existing project
  for (const project of projects) {
    html += `
      <option value="${project.id}">
        ${project.name}
      </option>
    `;
  }

  // Display the options
  dropdown.innerHTML = html;
};

// Show or hide the new project name input
export const handleProjectDropdownChange = () => {
  // Get the selected dropdown value
  const value = document.querySelector("#todo-project").value;

  // Get the new project input
  const newProjectInput = document.querySelector("#new-project-name");

  // Show the input only for a new project
  newProjectInput.hidden = value !== "new";
};

// Listen for clicks inside #app
app.addEventListener("click", (event) => {

  // Handle a click on "Show all projects"
  if (event.target.closest(".show-all-button")) {
    // Clear the selection, so no project is filtered
    setSelectedProject(null);

    // Redraw the page with every project visible
    renderProjects(projects);
    return;
  }

  // Find a clicked project button
  const projectButton = event.target.closest(".project-title");

  // Handle project selection
  if (projectButton) {
    // Save the clicked project's ID
    setSelectedProject(projectButton.dataset.projectId);

    // Update the display
    renderProjects(projects);
    return;
  }

  // Find a clicked edit button
  const editButton = event.target.closest(".edit-todo-button");

  // Find a clicked complete button
const toggleButton = event.target.closest(".toggle-todo-button");

// Handle marking a todo complete or incomplete
if (toggleButton) {
  // Get the project ID from the button
  const projectId = toggleButton.dataset.projectId;

  // Get the todo ID from the button
  const todoId = toggleButton.dataset.todoId;

  // Switch the todo's completion state
  toggleTodoCompletion(projectId, todoId);

  // Update the display
  renderProjects(projects);
  return;
}

  // Handle editing a todo
  if (editButton) {
    // Get the project ID from the button
    const projectId = editButton.dataset.projectId;

    // Get the todo ID from the button
    const todoId = editButton.dataset.todoId;

    // Find the project that contains the todo
    const project = getProjectById(projectId);

    // Stop if the project does not exist
    if (!project) return;

    // Find the todo to edit
    const todo = project.todos.find((currentTodo) => currentTodo.id === todoId);

    // Stop if the todo does not exist
    if (!todo) return;

    // Remember which todo is being edited
    editingTodoId = todoId;
    editingProjectId = projectId;

    // Fill the todo form with the current values
    document.querySelector("#todo-project").value = projectId;
    document.querySelector("#new-project-name").hidden = true;
    document.querySelector("#todo-title").value = todo.title;
    document.querySelector("#todo-description").value = todo.description;
    document.querySelector("#todo-due-date").value = todo.dueDate;
    document.querySelector("#todo-priority").value = todo.priority;

    // Change the submit button text
    document.querySelector("#todo-form button").textContent = "Update todo";

    return;
  }

  // Find a clicked project delete button
  const projectDeleteButton = event.target.closest(".delete-project-button");

  // Handle project deletion
  if (projectDeleteButton) {
    // Get the project ID to delete
    const projectId = projectDeleteButton.dataset.projectId;

       // Check BEFORE deleting: is this the selected project?
    // (After deletion it no longer exists, so we couldn't tell)
    if (getSelectedProject()?.id === projectId) {
      setSelectedProject(null);
    }

    // Now remove the project
    deleteProject(projectId);

    // Update the display
    renderProjects(projects);
    return;
  }

  // Find a clicked delete button
  const deleteButton = event.target.closest(".delete-todo-button");

  // Stop if the click was not on a delete button
  if (!deleteButton) return;

  // Get the project ID from the clicked todo button
  const projectId = deleteButton.dataset.projectId;

  // Get the todo ID from the clicked todo button
  const todoId = deleteButton.dataset.todoId;

  // Remove the todo from its own project
  deleteTodoFromProject(projectId, todoId);

  // Update the display
  renderProjects(projects);
});

// Handle todo form submission
export const handleTodoForm = (event) => {
  // Stop the browser from refreshing the page
  event.preventDefault();

  // Read the selected project option
  const projectChoice = document.querySelector("#todo-project").value;

  // Read the todo values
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

  // Check whether the user is editing an existing todo
  const isEditing = editingTodoId !== null;

  // Create a todo object only when adding a new todo
  const todo = isEditing
    ? null
    : createTodo({
        title,
        description,
        dueDate,
        priority,
      });

  // Handle updating an existing todo
  if (isEditing) {
    // Find the project containing the edited todo
    const project = getProjectById(editingProjectId);

    // Stop if the project does not exist
    if (!project) return;

    // Find the todo being edited
    const todoToEdit = project.todos.find(
      (currentTodo) => currentTodo.id === editingTodoId,
    );

    // Stop if the todo does not exist
    if (!todoToEdit) return;

    // Update the todo values
    todoToEdit.title = title;
    todoToEdit.description = description;
    todoToEdit.dueDate = dueDate;
    todoToEdit.priority = priority;

    // Clear the editing state
    editingTodoId = null;
    editingProjectId = null;
  } else if (projectChoice === "new") {
    // Read the new project name
    const projectName = document
      .querySelector("#new-project-name")
      .value.trim();

    // Stop if the project name is empty
    if (!projectName) {
      alert("Please enter a project title.");
      return;
    }

    // Create and store the new project
    const newProject = createProject(projectName);
    addProject(newProject);

    // Add the todo to the new project
    addTodoToProject(newProject.id, todo);
  } else {
    // Find the project chosen in the dropdown
    const chosenProject = getProjectById(projectChoice);

    // Stop if the chosen project does not exist
    if (!chosenProject) return;

    // Add the todo to the chosen project
    addTodoToProject(chosenProject.id, todo);
  }

  // Clear the form
  document.querySelector("#todo-form").reset();

  // Hide the new project input again
  document.querySelector("#new-project-name").hidden = true;

  // Return the submit button to Add todo mode
  document.querySelector("#todo-form button").textContent = "Add todo";

  // Update the project dropdown and display
  renderProjectOptions();
  renderProjects(projects);
};
