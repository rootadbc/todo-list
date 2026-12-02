// Import the stylesheet
import "./styles/style.css";


// Import UI functions from the UI module
import {
  renderProjects,
  handleTodoForm,
  handleProjectDropdownChange,
} from "./modules/ui.js";

// Import app state functions
import { 
  projects,
  loadProjects, 
} from "./modules/app.js";


// Load previously saved projects
loadProjects();

// Display the projects and todos
renderProjects(projects);


// Handle new todos submitted through the todo form
document
  .querySelector("#todo-form")
  .addEventListener("submit", handleTodoForm);

// Show or hide the new project input when the dropdown changes
document
  .querySelector("#todo-project")
  .addEventListener("change", handleProjectDropdownChange);