

function BackGraund(props){
    return(
        <div className="w-screen h-screen bg-[url('https://wallpaperaccess.com/full/2302948.jpg')] bg-no-repeat bg-center bg-current
         bg-slate-950/50 bg-blend-overlay flex justify-center p-6">{props.children}</div>


    );
}
export default BackGraund;