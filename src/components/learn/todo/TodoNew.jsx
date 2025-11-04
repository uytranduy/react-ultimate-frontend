import { useState } from "react"

const TodoNew = (props) => {
    const { addNewTodo } = props
    const [inputValue, setInputValue] = useState("");
    const HandleClick = () => {
        console.log(inputValue)
        addNewTodo(inputValue)
        setInputValue("");
    }
    const HandleChange = (value) => {
        setInputValue(value);
    }
    return (
        <div className="input-form justify-content-center">
            <input className="form-control me-2 " type="text" placeholder="Enter your task" value ={inputValue}
                onChange={(event) => { HandleChange(event.target.value) }} />
            <button className="btn btn-primary w-50"
                onClick={HandleClick}>Add</button>
        </div>
    )
}

export default TodoNew