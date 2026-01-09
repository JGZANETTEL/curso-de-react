import { ArrowRight, BookmarkCheck, CircleX} from "lucide-react";
import { useNavigate } from "react-router-dom";

function Tasks({tasks, onTaskClick, onDeleteTaskClick}) {
    const navigate = useNavigate();



    function onseeDetailsClick(task) {
        const query = new URLSearchParams();
        query.set("title", task.title);
        query.set("description", task.description);
        navigate(`/task?${query.toString()}`);
    }



    return (
        <ul className={`space-y-4 p-6 bg-slate-200/95 rounded-md shadow ${tasks.length === 0? "hidden":"block"}`}
        >{tasks.map((task) => (
            <li  key={task.id} className="flex gap-2">
                <button 
                onClick={() => onTaskClick(task.id)}
                 className={`bg-slate-400 w-full text-left flex items-center gap-2 text-white p-2 rounded-md ${task.isCompleted && "line-through"}`}>
                    {task.isCompleted && <BookmarkCheck/>}
                    {task.title}
            
                    </button>
            <button onClick={() => onseeDetailsClick(task)} className="bg-slate-400 p-2 rounded-md text-white"><ArrowRight /></button>
            
            <button onClick={() =>onDeleteTaskClick(task.id)}className="bg-slate-400 p-2 rounded-md text-white"> <CircleX /> </button>
            
            
            </li>
        ))}
        </ul>);
}

export default Tasks;