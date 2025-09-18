import { useState} from "react";
import H1 from './components/H1';
import H2 from './components/H2';
import H3 from './components/H3';
import H4 from './components/H4';
import styles from './app.module.css';

function App(){
const [ToDoList, setToDoList] = useState([]);
 const setToDo=(val1,val2)=>{
  setToDoList([...ToDoList, { name: val1, date: val2 }]);
  

 }
 const deleteToDo = (name) => {
  setToDoList(ToDoList.filter(item => item.name !== name));
};
return (

<>
<div className={styles.box}>
  <H1/>
  <H2 setToDoVal={setToDo}/>
  <H3 ToDoList={ToDoList}/>
  <H4 ToDoList={ToDoList} deleteItem={deleteToDo}/>
    </div>


</>

)













}
export default App;