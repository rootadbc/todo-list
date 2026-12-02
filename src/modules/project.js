// project that holds todos
// each project has a todos array, ready to store todo objects

export const createProject = (name) => (
    {
        // adding project with a unique ID, name and empty todo list
        id: crypto.randomUUID(),
        name,
        todos: [],
    }
);