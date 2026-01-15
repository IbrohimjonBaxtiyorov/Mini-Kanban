import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import Trash from "../assets/trash.svg";
import Pen from "../assets/pen.svg";

export default function TaskCard({ task, onEdit, onDelete }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task.id,
  });

  const style = {
    transform: CSS.Translate.toString(transform),
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center justify-between border border-gray-300 rounded-xl p-4 mb-2 bg-white cursor-grab active:cursor-grabbing"
    >
      <h3 {...listeners} {...attributes} className="font-bold w-full">
        {task.newTask}
      </h3>

      <div className="flex items-center gap-4">
        <button onClick={() => onEdit(task)}>
          <img className="w-5" src={Pen} alt="Edit" />
        </button>

        <button onClick={() => onDelete(task.id)}>
          <img className="w-5" src={Trash} alt="Delete" />
        </button>
      </div>
    </div>
  );
}
