import { createSlice } from "@reduxjs/toolkit";

function loadTasks() {
  try {
    const tasks = localStorage.getItem("tasks");
    return tasks ? JSON.parse(tasks) : [];
  } catch (e) {
    return [];
  }
}

function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
const initialState = {
  tasks: loadTasks(),
};

export const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTask: (state, action) => {
      const newTask = { id: Date.now(), ...action.payload };
      state.tasks = [...state.tasks, newTask];
      saveTasks(state.tasks);
    },
    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
      saveTasks(state.tasks);
    },
    updateTask: (state, action) => {
      const { id, newTask, status } = action.payload;
      state.tasks = state.tasks.map((task) =>
        task.id === id ? { ...task, newTask, status } : task
      );
      saveTasks(state.tasks);
    },
    updeateTaskStatus: (state, action) => {
      const { id, status } = action.payload;
      const task = state.tasks.find((t) => t.id === id);
      if (task) {
        task.status = status;
        saveTasks(state.tasks);
      }
    },
  },
});

export const { addTask, deleteTask, updateTask, updeateTaskStatus } =
  todoSlice.actions;
export default todoSlice.reducer;
