import { useDispatch, useSelector } from "react-redux";
import { deleteTask } from "../lib/redux-toolkit/todoSlice/kanbanSlice";
import { toast } from "sonner";
import { useDroppable } from "@dnd-kit/core";
import TaskCard from "./TaskCard";
export default function ColumnCard({ status, onEdit, searchQuery }) {
  const dispatch = useDispatch();
  const data = useSelector((state) => state.state.tasks);
  const { setNodeRef } = useDroppable({ id: status });
  const tasks = data.filter((t) => t.status === status);

  const filteredTasks = data.filter((task) => {
    const matchesStatus = task.status === status;
    const matchesSearch = task.newTask
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });
  function handleDelete(id) {
    dispatch(deleteTask(id));
    toast.success("Task deleted successfully! ✅");
  }
  const getColumnColor = () => {
    if (status === "To Do") return "border-blue-500 bg-blue-200";
    if (status === "In Progress") return "border-yellow-500 bg-yellow-100";
    if (status === "Done") return "border-green-500 bg-green-200";
  };
  return (
    <div
      ref={setNodeRef}
      className={` p-4 rounded border shadow-md ${getColumnColor()} min-h-50`}
    >
      <h3 className="text-center text-lg font-bold mb-4">{status}</h3>
      {!filteredTasks || filteredTasks.length === 0 ? (
        <p className="text-black text-center">No tasks available</p>
      ) : (
        filteredTasks?.map((task) => (
          <TaskCard
            task={task}
            onEdit={onEdit}
            onDelete={handleDelete}
            key={task.id}
          />
        ))
      )}
    </div>
  );
}
