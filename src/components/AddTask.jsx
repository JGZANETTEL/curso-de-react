import { useState } from "react";

function AddTasks({onAddTaskSubmit}) {
    const [title,setTitle]= useState("")
    const [description, setDescription] = useState("");
    
    return(
        <div className="space-y-4 p-6 bg-slate-200/95 rounded-md shadow flex flex-col">
            <input className="w-full border-slate-300 outline-slate-400 px-4 py-2 rounded-md" type="text" placeholder="Digite o título de sua tarefa!" value={title}
            onChange={(event) => setTitle(event.target.value) } />
            <input className="w-full border-slate-300 outline-slate-400 px-4 py-2 rounded-md" type="text" placeholder="descricão da tarefa!" value={description}
            onChange={(event) => setDescription(event.target.value) } />
            <button onClick={()=>{
             if (!title.trim() || !description.trim()){ 
                return alert ("preencha o Titulo e Descrição!!");
            }
         onAddTaskSubmit(title,description);
                setTitle("");
                setDescription("");
            }}className="bg-slate-500 text-white px-4 py-2 rounded-md font-medium">ADD</button>
        </div>
    );
}


export default AddTasks;