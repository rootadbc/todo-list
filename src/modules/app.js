// this is where we connect everything
// here - adding a project puts it into a projects

// holds the app current project in memory

export const projects = [];

// adds a project to app state
export const addProject = (project) => {
    projects.push(project);

    saveProjects();
};

// Store the ID of the project the user selected
let selectedProjectId = null;

// Find and return the currently selected project
export const getSelectedProject = () =>
    projects.find((project) => project.id === selectedProjectId);


// Save the ID of the project the user selected
export const setSelectedProject = (projectId) => {
    selectedProjectId = projectId;
};


// Add a todo to the project with the given ID
export const addTodoToProject = (projectId, todo) => {
  // Find the project that matches the ID
  const project = projects.find(
    (currentProject) => currentProject.id === projectId
  );

  // Stop if the project does not exist
  if (!project) return;

  // Add the todo to that project
  project.todos.push(todo);

  saveProjects();
};

// Remove a todo from a project using its ID
export const deleteTodoFromProject = (projectId, todoId) => {

    // Find the project that matches the ID
    const project = projects.find(
        (currentProject) => currentProject.id === projectId
    );

    // Stop if the project does not exist
    if (!project) return;

    // Find the index of the todo to remove
    const todoIndex = project.todos.findIndex(
        (todo) => todo.id === todoId
    );

    // Stop if the todo does not exist
    if(todoIndex === -1) return;

    // Remove the todo from the project
    project.todos.splice(todoIndex, 1);

    saveProjects();
};


// Switch a todo between complete and incomplete
export const toggleTodoCompletion = (projectId, todoId) => {
  // Find the project
  const project = projects.find(
    (currentProject) => currentProject.id === projectId
  );

  // Stop if the project does not exist
  if (!project) return;

  // Find the todo
  const todo = project.todos.find(
    (currentTodo) => currentTodo.id === todoId
  );

  // Stop if the todo does not exist
  if (!todo) return;

  // Reverse the completed value
  todo.completed = !todo.completed;

  saveProjects();
};

// Remove a project using its ID
export const deleteProject = (projectId) => {
  // Find the index of the project to remove
  const projectIndex = projects.findIndex(
    (project) => project.id === projectId
  );

  // Stop if the project does not exist
  if (projectIndex === -1) return;

  // Remove the project from the array
  projects.splice(projectIndex, 1);

  saveProjects();
};

// Find a project using its ID
export const getProjectById = (projectId) => {
  return projects.find((project) => project.id === projectId);
};

// Save projects in the browser
export const saveProjects = () => {
  localStorage.setItem("projects", JSON.stringify(projects));
};

// Load saved projects when the app starts
export const loadProjects = () => {
  // Get saved project text
  const savedProjects = localStorage.getItem("projects");

  // Stop if nothing was saved
  if (!savedProjects) return;

  // Convert saved text back into JavaScript data
  const parsedProjects = JSON.parse(savedProjects);

  // Replace the current projects array contents
  projects.length = 0;
  projects.push(...parsedProjects);
};