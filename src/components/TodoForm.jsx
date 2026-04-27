import { FiPlus } from "react-icons/fi";
import { IoTrashBinSharp } from "react-icons/io5";

const TodoForm = ({addNewTodo, todoText, setTodoText, deleteGroup}) => {
    return (
        <form className='todo-form' onSubmit={addNewTodo}>
            <div className="add-todo">
                <input type="text" value={todoText} onChange={(e) => setTodoText(e.target.value)} />
                <button type='submit'><FiPlus className='add' /></button>
            </div>
            <p className='notice'>※タスクは16文字以内で作成してください</p>
            <div className="delete-group">
                <button type='button' onClick={deleteGroup}><IoTrashBinSharp className='trash' /></button>
            </div>
        </form>
    )

}

export default TodoForm;