// Create a new todo object
export const createTodo = ({ title, description, dueDate, priority }) => {
  return {
    id: crypto.randomUUID(),
    title,
    description,
    dueDate,
    priority,

    // Tracks whether the todo is finished
    completed: false
  };
};