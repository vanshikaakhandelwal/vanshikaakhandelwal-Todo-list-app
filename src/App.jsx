import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';

function App() {

  const [todo, settodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setshowFinished] = useState(true)

  useEffect(() => {
   let todoString = localStorage.getItem("todos")
   if(todoString){
     let todos = JSON.parse(localStorage.getItem("todos"))
     setTodos(todos)
   }
    }, [])
    

const saveToLs = (params) => {
  localStorage.setItem("todos", JSON.stringify(todos))
}

const toggleFinished = (e) => {
  setshowFinished(!showFinished)
}



  const handleEdit = (e, id) => {
    let t = todos.filter(i=>i.id === id)
    settodo(t[0].todo)
     let newTodos = todos.filter(item => {
      return item.id !== id
    });

    setTodos(newTodos)
    saveToLs()
  }

  const handleDelete = (e, id) => {
    let confirmDelete = window.confirm("Do you really want to delete?");
    if (!confirmDelete) return;

    console.log(`this id is ${id}`)

    let newTodos = todos.filter(item => {
      return item.id !== id
    });

    setTodos(newTodos)
  }

  const handleAdd = () => {
    if (todo.trim() === "") return;

    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    settodo("")
    console.log(todos)
  }

  const handleChange = (e) => {
    settodo(e.target.value)
  }

  const handleChangebox = (e) => {
    let id = e.target.name;

    let index = todos.findIndex(item => {
      return item.id === id;
    })

    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;

    setTodos(newTodos)
  }

  return (
    <>
      <Navbar />

      <div className="container mx-auto my-5 rounded-xl p-5 bg-violet-100 min-h-[80vh]">
        <h1 className='font-black text-center text-xl'>iTask - Manage your todos at one place</h1>

        <div className="addTodo my-5 flex flex-col gap-4">
          <h2 className='text-lg font-bold'>Add a Todo</h2>

          <input 
            onChange={handleChange}
            value={todo}
            type="text"
            className='h-full bg-white p-2 rounded-md'
          />

          <button
            onClick={handleAdd}
            className='bg-violet-800 hover:bg-violet-950 px-4 py-1 text-sm font-bold text-white rounded-md '>
            Save
          </button>
        </div>
<input onChange={toggleFinished} type="checkbox" checked={showFinished} /> Show Finished
<hr />
        <h2 className='text-lg font-bold'>Your Todos</h2>

        <div className="todos">
          {todos.length === 0 && <div className='m-5'>NO Todos to display</div>}

          {todos.map(item => {

            return (showFinished || !item.isCompleted) && (
              <div key={item.id} className="todo flex w-1/4 my-3 justify-between">
                <div className='flex gap-5'>

                  <input
                    name={item.id}
                    onChange={handleChangebox}
                    type="checkbox"
                    checked={item.isCompleted}
                  />

                  <div className={item.isCompleted ? "line-through" : ""}>
                    {item.todo}
                  </div>
                </div>

                <div className="button flex h-full">
                  <button
                    onClick={(e)=>handleEdit(e, item.id)}
                    className='bg-violet-800 hover:bg-violet-950 p-3 py-1 text-sm font-bold text-white rounded-md mx-1'>
                    Edit
                  </button>

                  <button
                    onClick={(e) => { handleDelete(e, item.id) }}
                    className='bg-violet-800 hover:bg-violet-950 p-3 py-1 text-sm font-bold text-white rounded-md mx-1'>
                    Delete
                  </button>
                </div>

              </div>
            )
          })}
        </div>

      </div>
    </>
  )
}

export default App