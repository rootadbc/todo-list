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
