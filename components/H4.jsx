import styles from './H4.module.css';
import H5 from '../components/H5'; 
 function H4(props){
return (

<>
{props.ToDoList.length!==0&&<H5 arr={props.ToDoList} deleteItem={props.deleteItem}/>
 }
</>

)
}
export default H4;