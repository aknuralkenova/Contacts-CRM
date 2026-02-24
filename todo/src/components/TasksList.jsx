import {useRef} from "react";

function TasksList({ tasks, deleteTask }) {

  // const handleDelete = (id) => {
  //   console.log(id)
  // }

  return (
    <ul className="list-group">
      {
        tasks.map((task) => {
          return (
            <li className="list-group-item d-flex justify-content-between align-items-start" key={task.id}>
              <div className="ms-2 me-auto">
                <div className="fw-bold">{ task.title }</div>
                { task.description }
              </div>
              <button className="btn btn-danger" onClick={() => deleteTask(task.id) }>Delete</button>
            </li>
          )
        })
      }
    </ul>
  )
}

export default TasksList;
