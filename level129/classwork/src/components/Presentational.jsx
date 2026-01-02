import style from './style.css';

function RenderCount({count,decrement}){
    return(
        <div>
            <p style={style.p}>count is {count}</p>
            <button onClick={decrement} style={{color:"red",borderRadius:"10px"}}>decrement</button>
        </div>
    )
}

export default RenderCount;