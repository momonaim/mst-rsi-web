import React, { useState } from 'react'

export default function TP5() {
    const [tasks, setTasks] = useState([]);
    const [input, setInput] = useState('');

    const addTask = () => {
        const trimmed = input.trim();
        if (trimmed === '') {
            alert('Veuillez entrer une tâche.');
            return;
        }

        const newTask = { id: Date.now(), text: trimmed, completed: false };
        setTasks([...tasks, newTask]);
        setInput('');
    };

    const toggleTask = (id) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') addTask();
    };

    return (
        <div style={{ textAlign: 'center', marginTop: '30px', fontFamily: 'Arial' }}>
            <h1>TP5 - Gestion de tâches</h1>
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ajouter une nouvelle tâche"
                style={{ padding: '5px', width: '200px' }}
            />
            <button onClick={addTask} style={{ padding: '5px 10px', marginLeft: '10px' }}>
                Ajouter une tâche
            </button>

            <div style={{ marginTop: '20px' }}>
                {tasks.map((task) => (
                    <div
                        key={task.id}
                        style={{
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            marginTop: '10px',
                        }}
                    >
                        <span
                            style={{
                                marginRight: '10px',
                                fontSize: '18px',
                                textDecoration: task.completed ? 'line-through' : 'none',
                                color: task.completed ? 'green' : 'black',
                            }}
                        >
                            {task.text}
                        </span>
                        <button onClick={() => toggleTask(task.id)}>Réalisé</button>
                        <button onClick={() => deleteTask(task.id)} style={{ marginLeft: '10px' }}>
                            Supprimer
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}
