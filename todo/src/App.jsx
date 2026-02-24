import Header from "./components/Header.jsx";
import TasksList from "./components/TasksList.jsx";
import Form from "./components/Form.jsx";
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [tasks, setTasks] = useState([
  ])

  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {

    setTimeout(() => {
      setIsLoading(true)
      axios.get('http://localhost:3000/tasks')
        .then(res => {
          setTasks(res.data);
          setIsLoading(false);
        })
        .catch(err => {
          setError(err.message);
          setIsLoading(false);
        })
    }, 3000)



    // const fetchTasks = async () => {
    //   try {
    //     const res = await  axios.get('http://localhost:3000/tasks');
    //     setTasks(res.data);
    //   } catch (err) {
    //     setError(err.message);
    //   }

    // }

    // fetchTasks();

  }, []);

  const deleteTask = (id) => {
    // const filteredTasks = tasks.filter(task => task.id !== id);
    // setTasks(filteredTasks);

    axios.delete('http://localhost:3000/tasks/' + id ).then(res => {
      setTasks([...tasks.filter(task => task.id !== id)]);
    })
  }

  const addTask = (task) => {
    // setTasks([...tasks,]);
    axios.post('http://localhost:3000/tasks', task)
      .then(res => {
        setTasks([...tasks, res.data]);
      })
      .catch(err => {
        setError(err.message);
      })
  }

  return (
    <>
      <Header tasksCount={tasks.length}/>
      <div className="container py-4">
        <div className="mb-3">
          <Form addTask={addTask}/>
        </div>
        { error && <div className="alert alert-danger">{ error }</div> }
        { isLoading && <div className="alert alert-info">Loading...</div> }
        <TasksList tasks={tasks} deleteTask={deleteTask}></TasksList>
      </div>
    </>
  )
}

export default App;
