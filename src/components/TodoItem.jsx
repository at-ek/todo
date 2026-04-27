import { FiX, FiCheck } from "react-icons/fi";

const TodoItem = ({ key, item, toggleTodo, deleteTodo }) => {
    return (
        <li key={key} className={item.completed ? 'completed' : ''}>
            <p>・<label>{item.text}</label></p>
            <div className="buttons">
                <button type='button' className={`completed-todo ${item.completed ? 'completed' : ''}`} onClick={() => toggleTodo(item.id)}><FiCheck className="check"/></button>
                <button className='delete-todo' onClick={() => deleteTodo(item.id)}><FiX className="delete"/></button>
            </div>
        </li>
    )

}

export default TodoItem;