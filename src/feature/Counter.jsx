 import React from "react"
 import {useSelector , useDispatch} from "react-redux"
 import { increment, decrement, reset } from "./counterslice";
 const Counter =()=>{
     const count  = useSelector((state)=>state.counter.value);
     const dispatch =useDispatch();
     return(
        <div style={{ textAlign: "center", marginTop: 80 }}>
      <h1>Counter</h1>
<p style={{fontSize:28}}>{count}</p>
<div style={{display:"flex", gap:10, justifyContent:"center"}}>
    <button onClick={()=>dispatch(decrement())}>Susbtract</button>
    <button onClick={()=>dispatch(reset())}>Reset</button>
    <button onClick={()=>dispatch(increment())}>Add</button>


</div>
        </div>
     )

 }
  export default Counter