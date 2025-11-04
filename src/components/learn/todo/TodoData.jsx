const TodoData = (props) => {
    const { todoList, deleteTodo } = props
    return (
        <div className="todo-data">

            <table className="table table-hover table-bordered">
                <thead >
                    <tr>
                        <th scope="col">Id</th>
                        <th scope="col">Name</th>
                        <th scope="col">Todo</th>
                        <th scope="col" style={{ width: "200px" }}>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {todoList.map((item, index) => {
                        return (
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td>{item.name}</td>
                                <td>{item.act}</td>
                                <td style={{ width: "200px" }}>
                                    <button className="btn btn-warning m-2">Update</button>
                                    <button className="btn btn-danger m-2"
                                        onClick={(event) => {
                                            deleteTodo(item.id)
                                            event.target.closet('tr').remove()

                                        }}
                                    >Delete</button>
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>

    )
}
export default TodoData;