import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const shema = z.object({
  title: z.string().min(3, 'Title should be at least 3 characters long'),
  description: z.string()
    .min(3, 'Description should be at least 3 characters long')
    .max(100, 'Description should be at most 100 characters long'),
  priority: z.coerce.number().min(1, 'Priority should be at least 1').max(5, 'Priority should be at most 5'),
})

function Form(props) {
  // const titleRef = useRef(null);
  // const descRef = useRef(null);
  // const priorityRef = useRef(null);

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      title: '',
      description: 'Some default text',
      priority: 3,
    },
    resolver: zodResolver(shema)
  })

  const [task, setTask] = useState({
    title: 'Todo task',
    description: 'Some default text',
    priority: 3,
  })

  // const handleSubmit = (event) => {
  //   event.preventDefault();
  //   props.addTask(task);
  // }

  return (
    <form onSubmit={handleSubmit((data) => props.addTask(data))}>
      <div className="card">
        <div className="card-body">
          <p>{ task.title }</p>
          <div className="mb-3">
            <label htmlFor="title" className="form-label">Title</label>
            <input { ...register('title') }
                   className="form-control"
                   id="title"
            />
            { errors.title && <p className="text-danger">{ errors.title.message }</p> }
          </div>
          <div className="mb-3">
            <label htmlFor="description" className="form-label">Description</label>
            <textarea { ...register('description') }
                      id="description"
                      rows="10"
                      className="form-control"
            />
            { errors.description && <p className="text-danger">{ errors.description.message }</p> }
          </div>
          <div className="mb-3">
            <label htmlFor="priority" className="form-label">Priority</label>
            <input { ...register('priority') }
                   className="form-control"
                   id="priority"
                   type="number"
            />
            { errors.priority && <p className="text-danger">{ errors.priority.message }</p> }
          </div>

          <button className="btn btn-success">Add task</button>
        </div>
      </div>

    </form>
  )
}

export default Form;
