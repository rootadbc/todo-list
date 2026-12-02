// this is where we connect everything
// here - adding a project puts it into a projects

// holds the app current project in memory

export const projects = [];

// adds a project to app state
export const addProject = (project) => {
    projects.push(project);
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
};