export const createTodo = ({ title, description, dueDate, priority }) => ({
  id: crypto.randomUUID(),
  title,
  description,
  dueDate,
  priority,
});