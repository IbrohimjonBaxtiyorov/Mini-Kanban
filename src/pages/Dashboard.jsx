import { toast } from "sonner";
import plusIcon from "../assets/plus.svg";
import Search from "../assets/search.svg";
import cancel from "../assets/xIcon.svg";
import ColumnCard from "../components/ColumnCard";
import { validation } from "../helper/utils";
import { useDispatch } from "react-redux";
import {
  addTask,
  updateTask,
  updeateTaskStatus,
} from "../lib/redux-toolkit/todoSlice/kanbanSlice";
import { useState } from "react";
import { closestCenter, DndContext } from "@dnd-kit/core";
export default function Dashboard() {
  const [editingTask, setEditingTask] = useState(null);
  const [currentStatus, setCurrentStatus] = useState("To Do");
  const [searchQuery, setSearchQuery] = useState("");

  const dispatch = useDispatch();
  
  function handleSubmit(e) {
    e.preventDefault();
    const formdata = new FormData(e.target);
    const sendData = {};
    formdata.forEach((value, key) => {
      sendData[key] = value;
    });
    const result = validation(sendData);
    if (result) {
      toast.error(result.message);
      e.target[result.target].focus();
    } else {
      if (editingTask) {
        const isTextChanged = editingTask.newTask !== sendData.newTask;
        const isStatusChanged = editingTask.status !== sendData.status;
        if (!isTextChanged && !isStatusChanged) {
          toast.info("There is no change.");
          return;
        }
        dispatch(
          updateTask({
            id: editingTask.id,
            newTask: sendData.newTask,
            status: sendData.status,
          })
        );
        setEditingTask(null);
        toast.success("Task updated successfully! ✅");
        e.target.reset();
      } else {
        toast.success("Task added successfully! ✅");
        dispatch(addTask(sendData));
        e.target.reset();
      }
    }
  }

  function handleDragEnd(event) {
    const { active, over } = event;
    if (!over) return;
    const taskId = active.id;
    const newStatus = over.id;
    dispatch(updeateTaskStatus({ id: taskId, status: newStatus }));    
  }
  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <div className="container mx-auto p-5  ">
        <h2 className="text-2xl font-bold">Mini Kanban Board</h2>
        <form onSubmit={handleSubmit}>
          <div className="flex items-center gap-4 mt-5">
            <input
              type="text"
              name="newTask"
              placeholder="Add new task"
              className="w-full border border-gray-300 px-4 py-2 rounded-xl focus:outline-none focus:border-gray-600"
              key={editingTask?.id || "new"}
              defaultValue={editingTask ? editingTask.newTask : ""}
            />
            {editingTask && (
              <button
                type="button"
                className="min-w-40 flex items-center gap-2 bg-gray-500 text-white p-2 rounded-xl"
                onClick={() => setEditingTask(null)}
              >
                <img className="w-4" src={cancel} alt="" />
                Cancel Edit
              </button>
            )}

            <button
              type="submit"
              className="min-w-40 flex items-center gap-2 bg-blue-500 text-white p-2 rounded-xl"
            >
              <img className="w-6" src={plusIcon} />
              {editingTask ? "Updeate" : "Add Task"}
            </button>
          </div>
          <div className="flex gap-6 mt-4">
            {["To Do", "In Progress", "Done"].map((status) => (
              <label
                key={status}
                className="flex items-center gap-2 cursor-pointer"
              >
                <input
                  type="radio"
                  name="status"
                  className="accent-blue-500"
                  value={status}
                  checked={currentStatus === status}
                  onChange={(e) => setCurrentStatus(e.target.value)}
                />
                <span>{status}</span>
              </label>
            ))}
          </div>
        </form>
        <div className="mt-5 flex gap-2 w-full border border-gray-300 px-4 py-2 rounded-xl focus:border-gray-600 ">
          <img src={Search} className="w-5" alt="Search" />
          <input
            placeholder="Search tasks.."
            className="focus:outline-none w-full "
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
          <ColumnCard
            status="To Do"
            onEdit={(task) => setEditingTask(task)}
            searchQuery={searchQuery}
          />
          <ColumnCard
            status="In Progress"
            onEdit={(task) => setEditingTask(task)}
            searchQuery={searchQuery}
          />
          <ColumnCard
            status="Done"
            onEdit={(task) => setEditingTask(task)}
            searchQuery={searchQuery}
          />
        </div>
      </div>
    </DndContext>
  );
}
