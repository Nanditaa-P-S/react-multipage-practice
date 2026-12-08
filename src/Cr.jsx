import React,{useState} from "react";
function Cr() {
    const [name,setName]=useState(true);
    const change1=()=>
    {
        setName(!name);
    }
    return (
        <div>
            {name? <h1>Nethra</h1> : <h1>Sabiiiiiiii</h1> }
            <button onClick={change1}>Change name</button>
        </div>
    );
}

export default Cr;