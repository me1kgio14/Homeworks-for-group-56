import { useState } from "react";
import RenderCount from "./presentational";

function Container(){
    const [count,setCount]=useState(0);
    const decrement=()=>{
        setCount(count-1);
    }

    return(
        <RenderCount count={count} decrement={decrement}/>
    )
}

export default Container;