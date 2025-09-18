import styles from './H5.module.css';
import { MdDelete } from "react-icons/md"; 
 function H5(props){
return (

<>
{props.arr.map((val,ind)=>(
<div className={styles.div} key={ind}>
<p>{val.name}</p>
<p>{val.date}</p>
<button type="submit" onClick={()=>props.deleteItem(val.name)}><MdDelete /></button>
</div>

))}
<form >



</form>
</>

)
}
export default H5;