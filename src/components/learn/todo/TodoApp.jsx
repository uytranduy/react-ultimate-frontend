import TodoNew from "./TodoNew"
import TodoData from "./TodoData"
import reactLogo from '../../../assets/react.svg'
import { useState } from "react"
const TodoApp = () => {
    const [todoList, setTodoList] = useState([])
    const randomInt = (min, max) => {
        return Math.floor(Math.random() * (max - min + 1) + min);
    }
    const addNewTodo = (name) => {
        const newTodo = {
            id: randomInt(1, 1000000),
            name: name,
            act: ""
        }
        setTodoList([...todoList, newTodo])
    }
    const deleteTodo = (id) => {
        const newTodoList = todoList.filter((item) => {
            return item.id !== id
        })
        setTodoList(newTodoList);
    }

    return (
        <div className="todo-container form-control ">
            <h2 className="text-center mb-4">Todo List</h2>

            <TodoNew
                addNewTodo={addNewTodo}
            />

            {/* way 1:
      {todoList.length > 0 &&
        <TodoData
          todoList={todoList}
        />
      }
      {todoList.length === 0 &&
        <div className="react-logo">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </div>
      } */}
            {todoList.length > 0 ?
                <TodoData
                    todoList={todoList}
                    deleteTodo={deleteTodo}
                />
                :
                <div className="react-logo">
                    <img src={reactLogo} className="logo react" alt="React logo" />
                </div>
            }



        </div>
    )
}
export default TodoApp