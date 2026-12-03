// ui.js contains functions that turn project data into visible HTML.

// Import app state and project selection functions
import {
  addProject,
  projects,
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

// Store the IDs of the todo (and its project) being edited
let editingTodoId = null;
let editingProjectId = null;

// Remember which projects are open (their todos are visible).
const openProjectIds = new Set();

// Remember which todos are expanded (their details are visible)
const openTodoIds = new Set();

// Turn the projects array into visible HTML
export const renderProjects = (projects) => {
  // Start with empty HTML
  let html = "";

  // Loop through every project (all projects always show)
  for (const project of projects) {
    // A project is "selected" (highlighted) when it is open
    const isSelected = openProjectIds.has(project.id);

    // Add a clickable project heading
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

      <ul ${isSelected ? "" : "hidden"}>`;

    // Loop through this project's todos
    for (const todo of project.todos) {
      // A todo is open when its ID is in the Set
      const isTodoOpen = openTodoIds.has(todo.id);

      // Add the todo to the list
      html += `
        <li class="${todo.completed ? "completed-todo" : ""}">

          <strong
            class="todo-title ${isTodoOpen ? "open" : ""}"
            data-todo-id="${todo.id}">
            ${todo.title}
          </strong>

          <div class="todo-details" ${isTodoOpen ? "" : "hidden"}>
            <p>${todo.description}</p>
            <p>Due: ${todo.dueDate}</p>
            <p class="priority priority-${todo.priority}">Priority: ${todo.priority}</p>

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
          </div>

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
  // Find a clicked project button
  const projectButton = event.target.closest(".project-title");

  // Handle opening and closing a project
  if (projectButton) {
    // Get the clicked project's ID
    const projectId = projectButton.dataset.projectId;

    // If it is open, close it; otherwise open it
    if (openProjectIds.has(projectId)) {
      openProjectIds.delete(projectId);
    } else {
      openProjectIds.add(projectId);
    }

    // Redraw the page with the new open/closed state
    renderProjects(projects);
    return;
  }

  // Find a clicked todo title
  const todoTitle = event.target.closest(".todo-title");

  // Handle opening and closing a todo's details
  if (todoTitle) {
    // Get the clicked todo's ID
    const todoId = todoTitle.dataset.todoId;

    // If it is open, close it; otherwise open it
    if (openTodoIds.has(todoId)) {
      openTodoIds.delete(todoId);
    } else {
      openTodoIds.add(todoId);
    }

    // Redraw with the new open/closed state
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

    // Forget the deleted project's open/closed state
    openProjectIds.delete(projectId);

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

  // Forget the deleted todo's open/closed state
  openTodoIds.delete(todoId);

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

    // Open the new project so the todo is visible
    openProjectIds.add(newProject.id);

  } else {
    // Find the project chosen in the dropdown
    const chosenProject = getProjectById(projectChoice);

    // Stop if the chosen project does not exist
    if (!chosenProject) return;

    // Add the todo to the chosen project
    addTodoToProject(chosenProject.id, todo);

    // Open the chosen project so the new todo is visible
    openProjectIds.add(chosenProject.id);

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
