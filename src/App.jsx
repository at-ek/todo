import { useState, useEffect, useRef } from 'react';
import { FaRegArrowAltCircleUp } from "react-icons/fa"
import Group from './components/Group';
import GroupForm from './components/GroupForm';

function App() {
  // scrollTop
  const headerRef = useRef(null)
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setShowTopBtn(!entry.isIntersecting);
    });

    if(headerRef.current) {
      observer.observe(headerRef.current);
    }

    return () => observer.disconnect();
  });

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavaior: 'smooth'
    });
  }
  // scrollTop


  // groupデータ
  const [groups, setGroups] = useState(() =>{
    const saved = localStorage.getItem('groups')
    return saved ? JSON.parse(saved) : [
      { id: "g1", name: "10年後" },
      { id: "g2", name: "プライベート" }
    ]
  });

  // localStrage
  useEffect(() => {
    localStorage.setItem('groups', JSON.stringify(groups));
  }, [groups]);
  // localStrage

  const deleteGroup = (id) => {
    setGroups(prev => prev.filter((g) => {
      return (
        g.id !== id
      )
    }))

    setTodos(prev => prev.filter((todo) => todo.groupId !== id))
  }

  // groupUI管理
  const [groupOpen, setGroupOpen] = useState(null);
  const groupOpenTab = (id) => {
    setGroupOpen(prev => prev === id ? null : id);
  }
  // groupUI管理
  // groupデータ


  // todoデータ
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [
      { id: "t1", text: "アリの観察", groupId: "g2" },
      { id: "t2", text: "超金持ち", groupId: "g1" }
    ]
  });

  // localStrage
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);
  // localStrage

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter((todo) => {
      return (
        todo.id !== id
      )
    }))
  }

  const toggleTodo = (todoId) => {
    setTodos(prev => 
      prev.map(todo => 
        todo.id === todoId
          ? {...todo, completed: !todo.completed}
          : todo
      )
    )
  }

  const addTodo = (text, groupId) => {
    const newTodo = {
      id: crypto.randomUUID(),
      text,
      groupId,
      completed: false
    }

    setTodos(prev => [...prev, newTodo]);
  }

  // todoデータ


  // groupForm管理
  const [groupFormOpen, setGroupFormOpen] = useState(false);
  // groupFormUI管理
  const groupFormOpenTab = () => {
    setGroupFormOpen(prev => !prev);
  }
  // groupFormUI管理

  // group追加
  const [addGroupName, setAddGroupName] = useState('');

  const addGroup = (name) => {
    if(!name.trim() || name.length > 8) return;

    const newGroup = {
      id: crypto.randomUUID(),
      name
    };

    setGroups(prev => [...prev, newGroup]);
    setAddGroupName('');
  };
  // group追加
  // groupForm管理

  return (
    <>
      <button href='#' className={`scroll-top ${showTopBtn ? 'show' : ''}`} onClick={scrollToTop}><FaRegArrowAltCircleUp className='arrow'/></button>

      <header ref={headerRef}>
        <div className="header-inner">
          <h1 className="logo">My ToDo</h1>
        </div>
      </header>

      <main>
        <GroupForm
          groupFormOpen={groupFormOpen}
          groupFormOpenTab={groupFormOpenTab}
          addGroupName={addGroupName}
          setAddGroupName={setAddGroupName}
          addGroup={addGroup}
        />

        {groups.map((group) => {
          return <Group
            key={group.id}
            id={group.id}
            name={group.name}
            todos={todos.filter((t) => t.groupId === group.id)}
            addTodo={addTodo}
            toggleTodo={toggleTodo}
            groupOpen={groupOpen}
            groupOpenTab={groupOpenTab}
            deleteTodo={deleteTodo}
            deleteGroup={deleteGroup}
          />
        })}
      </main>

      <footer>
        <p><small>&copy; Keita Shida 2026</small></p>
      </footer>
    </>
  )
}

export default App
