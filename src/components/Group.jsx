import { useState } from 'react';
import { FiPlus } from "react-icons/fi";
import TodoItem from './TodoItem';
import TodoForm from './TodoForm';

const Group = (
    {
        id,
        name,
        groupOpen,
        groupOpenTab,
        todos,
        addTodo,
        toggleTodo,
        deleteTodo,
        deleteGroup
    }
) => {
    const [todoText, setTodoText] = useState('');

    const addNewTodo = (e) => {
        e.preventDefault();

        if (!todoText.trim() || todoText.length > 16) return;

        addTodo(todoText, id);
        setTodoText('');
    }

    return (
        <>
            <section className='group'>
                <h3>
                    <p className="group-name">{name}</p>
                    <button onClick={() => groupOpenTab(id)}><FiPlus className={`toggle ${groupOpen === id ? 'active' : ''}`} /></button>
                </h3>
                <div className={`todos ${groupOpen === id ? 'open' : ''}`}>
                    <ul>
                        {todos.map((item) =>
                            <TodoItem
                                key={item.id}
                                item={item}
                                toggleTodo={toggleTodo}
                                deleteTodo={deleteTodo}
                            />
                        )}
                    </ul>
                    <TodoForm
                        addNewTodo={addNewTodo}
                        todoText={todoText}
                        setTodoText={setTodoText}
                        deleteGroup={() => deleteGroup(id)}
                    />
                </div>
            </section>
        </>
    )
}

export default Group;