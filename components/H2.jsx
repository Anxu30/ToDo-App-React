import { useState,useRef } from 'react';
import styles from './H2.module.css';
import { IoBagAdd } from "react-icons/io5"; 
 function H2(props){
const ToDoItem =useRef(null);

const ToDoDate=useRef(null);

  const setVal=(ev)=>{
    ev.preventDefault();
    
    {ToDoItem.current.value && ToDoDate.current.value && props.setToDoVal(ToDoItem.current.value,ToDoDate.current.value)};
       ToDoItem.current.value = "";   
       ToDoDate.current.value = "";
       ToDoItem.current.focus();
  }


return (

<>

<form onSubmit={setVal} className={styles.form}>
<input type="text" name="name" id="name" placeholder='Enter ToDo here'   ref={ToDoItem}  />
<input type="date" name="date" ref={ToDoDate} id="date"  />
<button type='submit'> <IoBagAdd size={24} /></button>

</form>

</>

)
}

export default H2;
