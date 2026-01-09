
import { useEffect, useState } from "react";
import AddTasks from "./components/AddTask";
import Tasks from "./components/Task";
import {v4} from 'uuid';
import BackGraund from "./components/BackGraund";
function App() {
  //states 

  const [tasks, setTasks] = useState(JSON.parse(localStorage.getItem("tasks")) || []

);


  useEffect(()=>{localStorage.setItem("tasks",JSON.stringify(tasks));

  },[tasks]);




  function onTaskClick(taskId) {
    const newTasks = tasks.map((task) => {

      //preciso atualizar
      if (task.id === taskId) {
        return { ...task, isCompleted: !task.isCompleted };
      }
      return task;

    });
    setTasks(newTasks);
    }
  function onDeleteTaskClick(taskId) {
      const newTasks = tasks.filter(task => task.id !== taskId);
      setTasks(newTasks);

  }
  function onAddTaskSubmit(title,description){
    const newTask = {
      id: v4(),
      title: title,
      description: description,
      isCompleted: false,
    };
    setTasks([...tasks, newTask]);
  }
  


return (
  <BackGraund>
    <div className="w-[500px] space-y-4">
      <h1 className="text-3xl text-slate-100 font-bold text-center">Gerenciador De Tarefas</h1>
      <AddTasks onAddTaskSubmit={onAddTaskSubmit}/>


      <Tasks tasks={tasks} 
      onTaskClick={onTaskClick} 
      onDeleteTaskClick={onDeleteTaskClick} 
      />


    </div>
  </BackGraund>
  );
}

//onTaskClick serve para identificar quando vc clicou 


export default App;