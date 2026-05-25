let tasks = [
  {
    id: 1,
    title: "Finish React Assignment",
    completed: false,
  },
  {
    id: 2,
    title: "Study Next.js",
    completed: true,
  },
];

// GET TASKS
export const getTasks = () => {
  return tasks;
};

// ADD TASK
export const addTask = (title) => {
  const newTask = {
    id: Date.now(),
    title,
    completed: false,
  };

  tasks.push(newTask);
};

// TOGGLE COMPLETE
export const toggleTask = (id) => {
  tasks = tasks.map((task) =>
    task.id === id
      ? { ...task, completed: !task.completed }
      : task
  );
};

// DELETE TASK
export const deleteTask = (id) => {
  tasks = tasks.filter((task) => task.id !== id);
};