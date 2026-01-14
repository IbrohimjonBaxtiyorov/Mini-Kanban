export function validation(data) {
  if (!data.newTask) {
    return {
      target: "newTask",
      message: "Task name cannot be empty. ❌",
    };
  }
  if (data.newTask.trim().length < 3) {
    return {
      target: "newTask",
      message: "Task name must be at least 3 characters long. ❌",
    };
  }
  return false;
}
