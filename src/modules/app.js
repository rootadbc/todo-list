// this is where we connect everything
// here - adding a project puts it into a projects

// holds the app current project in memory

export const projects = [];

// adds a project to app state
export const addProject = (project) => {
    projects.push(project);
};
