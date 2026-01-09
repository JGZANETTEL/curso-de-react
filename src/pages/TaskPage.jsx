import { ChevronsLeft } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import BackGraund from "../components/BackGraund";

function TaskPages() {

    const [searchParams] = useSearchParams();
    const title = searchParams.get("title");
    const description = searchParams.get("description");
    const navigate = useNavigate()




    return (
    <BackGraund>
        <div className="w-[500px] mx-auto space-y-4">
            <div className="flex relative mb-6 ">
                <button  onClick={() => navigate(-1)}className=" left-0 top-0 bottom-0  text-slate-100"><ChevronsLeft /></button>
                <h1 className="text-3xl text-slate-100 font-bold text-center justify-center">
                Detalhes Da Tarefa

            </h1></div>
            <div className="bg-slate-200 p-4 rounded-md">
                <h2 className="` text-slate-600 text-xl font-black ">{title}</h2>
                <p className="` text-black font-mono">{description}</p>
            </div>
        </div>

    </BackGraund>);
}


export default TaskPages;