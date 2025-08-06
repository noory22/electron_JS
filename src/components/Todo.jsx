import React, { useState, useEffect } from 'react';

const Todo = () => {
    const [todos, setTodos] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [filter, setFilter] = useState('all');
    const [sortBy, setSortBy] = useState('added');

    // Styles
    const styles = {
        app: {
            maxWidth: '600px',
            margin: '0 auto',
            padding: '20px',
            background: 'white',
            borderRadius: '8px',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
            fontFamily: 'Arial, sans-serif'
        },
        header: {
            textAlign: 'center',
            color: '#2c3e50',
            marginBottom: '20px'
        },
        inputContainer: {
            display: 'flex',
            marginBottom: '20px'
        },
        input: {
            flex: '1',
            padding: '10px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '16px'
        },
        addButton: {
            padding: '10px 20px',
            background: '#3498db',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            marginLeft: '10px',
            cursor: 'pointer',
            fontSize: '16px'
        },
        addButtonHover: {
            background: '#2980b9'
        },
        filters: {
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '15px'
        },
        select: {
            padding: '8px',
            borderRadius: '4px',
            border: '1px solid #ddd'
        },
        todoList: {
            listStyle: 'none',
            padding: '0'
        },
        todoItem: {
            display: 'flex',
            alignItems: 'center',
            padding: '15px',
            borderBottom: '1px solid #eee',
            transition: 'all 0.2s'
        },
        todoItemHover: {
            background: '#f9f9f9'
        },
        todoContent: {
            flex: '1',
            marginLeft: '15px'
        },
        todoText: {
            display: 'block',
            marginBottom: '8px',
            fontSize: '16px'
        },
        completedText: {
            textDecoration: 'line-through',
            color: '#95a5a6'
        },
        todoMeta: {
            display: 'flex',
            gap: '10px'
        },
        metaInput: {
            padding: '5px',
            border: '1px solid #ddd',
            borderRadius: '4px',
            fontSize: '12px'
        },
        priorityLow: {
            backgroundColor: '#d4edda'
        },
        priorityMedium: {
            backgroundColor: '#fff3cd'
        },
        priorityHigh: {
            backgroundColor: '#f8d7da'
        },
        deleteButton: {
            background: '#e74c3c',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            padding: '8px 12px',
            cursor: 'pointer',
            marginLeft: '10px'
        },
        deleteButtonHover: {
            background: '#c0392b'
        }
    };

    // Load todos from localStorage on component mount
    useEffect(() => {
        const savedTodos = JSON.parse(localStorage.getItem('todos')) || [];
        setTodos(savedTodos);
    }, []);

    // Save todos to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]);

    const addTodo = () => {
        if (inputValue.trim()) {
            setTodos([...todos, {
                id: Date.now(),
                text: inputValue.trim(),
                completed: false,
                dueDate: '',
                priority: 'medium',
                category: 'general'
            }]);
            setInputValue('');
        }
    };

    const toggleTodo = (id) => {
        setTodos(todos.map(todo => 
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    };

    const updateTodo = (id, updates) => {
        setTodos(todos.map(todo => 
            todo.id === id ? { ...todo, ...updates } : todo
        ));
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') addTodo();
    };

    const getPriorityStyle = (priority) => {
        switch (priority) {
            case 'low': return styles.priorityLow;
            case 'high': return styles.priorityHigh;
            default: return styles.priorityMedium;
        }
    };

    const filteredTodos = todos.filter(todo => {
        if (filter === 'completed') return todo.completed;
        if (filter === 'active') return !todo.completed;
        return true;
    });

    const sortedTodos = [...filteredTodos].sort((a, b) => {
        if (sortBy === 'due') {
            if (!a.dueDate) return 1;
            if (!b.dueDate) return -1;
            return new Date(a.dueDate) - new Date(b.dueDate);
        }
        if (sortBy === 'priority') {
            const priorityOrder = { high: 1, medium: 2, low: 3 };
            return priorityOrder[a.priority] - priorityOrder[b.priority];
        }
        return b.id - a.id; // Default sort by added (newest first)
    });

    return (
        <div style={styles.app}>
            <h1 style={styles.header}>My Todo List</h1>
            
            <div style={styles.inputContainer}>
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Add a new task..."
                    style={styles.input}
                />
                <button 
                    onClick={addTodo}
                    style={styles.addButton}
                    onMouseOver={(e) => e.target.style.background = styles.addButtonHover.background}
                    onMouseOut={(e) => e.target.style.background = styles.addButton.background}
                >
                    Add
                </button>
            </div>

            <div style={styles.filters}>
                <select 
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    style={styles.select}
                >
                    <option value="all">All</option>
                    <option value="completed">Completed</option>
                    <option value="active">Active</option>
                </select>
                
                <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    style={styles.select}
                >
                    <option value="added">Date Added</option>
                    <option value="due">Due Date</option>
                    <option value="priority">Priority</option>
                </select>
            </div>

            <ul style={styles.todoList}>
                {sortedTodos.map(todo => (
                    <li 
                        key={todo.id} 
                        style={{
                            ...styles.todoItem,
                            ...(todo.completed ? { opacity: 0.8 } : {})
                        }}
                        onMouseOver={(e) => e.currentTarget.style.background = styles.todoItemHover.background}
                        onMouseOut={(e) => e.currentTarget.style.background = 'white'}
                    >
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => toggleTodo(todo.id)}
                        />
                        
                        <div style={styles.todoContent}>
                            <span style={{
                                ...styles.todoText,
                                ...(todo.completed ? styles.completedText : {})
                            }}>
                                {todo.text}
                            </span>
                            
                            <div style={styles.todoMeta}>
                                <select
                                    value={todo.priority}
                                    onChange={(e) => updateTodo(todo.id, { priority: e.target.value })}
                                    style={{
                                        ...styles.metaInput,
                                        ...getPriorityStyle(todo.priority)
                                    }}
                                >
                                    <option value="low">Low</option>
                                    <option value="medium">Medium</option>
                                    <option value="high">High</option>
                                </select>
                                
                                <input
                                    type="date"
                                    value={todo.dueDate}
                                    onChange={(e) => updateTodo(todo.id, { dueDate: e.target.value })}
                                    style={styles.metaInput}
                                />
                                
                                <input
                                    type="text"
                                    value={todo.category}
                                    onChange={(e) => updateTodo(todo.id, { category: e.target.value })}
                                    placeholder="Category"
                                    style={styles.metaInput}
                                />
                            </div>
                        </div>
                        
                        <button
                            onClick={() => deleteTodo(todo.id)}
                            style={styles.deleteButton}
                            onMouseOver={(e) => e.target.style.background = styles.deleteButtonHover.background}
                            onMouseOut={(e) => e.target.style.background = styles.deleteButton.background}
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Todo;