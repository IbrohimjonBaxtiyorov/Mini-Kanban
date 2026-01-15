import { useDispatch, useSelector } from "react-redux";
import Trash from "../assets/trash.svg";
import Pen from "../assets/pen.svg";
import { deleteTask } from "../lib/redux-toolkit/todoSlice/kanbanSlice";
import { toast } from "sonner";
export default function ColumnCard({ status, onEdit, searchQuery }) {
  const dispatch = useDispatch();
  const data = useSelector((state) => state.state.tasks);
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
    <div className={` p-4 rounded border shadow-md ${getColumnColor()} min-h-50`}>
      <h3 className="text-center text-lg font-bold mb-4">{status}</h3>
      {!filteredTasks || filteredTasks.length === 0 ? (
        <p className="text-black text-center">No tasks available</p>
      ) : (
        filteredTasks?.map((task) => (
          <div
            key={task.id}
            className="flex items-center justify-between border border-gray-300 rounded-xl p-4 mb-2 bg-white"
          >
            <h3 className="font-bold">{task.newTask}</h3>
            <div className="flex items-center gap-5">
              <button onClick={() => onEdit(task)}>
                <img className="w-5" src={Pen} alt="Edit" />
              </button>
              <button onClick={() => handleDelete(task.id)}>
                <img className="w-5" src={Trash} alt="Delete" />
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
