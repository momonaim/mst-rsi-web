import React, { useState } from 'react';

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
        <div style={styles.container}>
            <h1 style={styles.title}> TP5 - Gestion de tâches</h1>

            <div style={styles.inputGroup}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ajouter une nouvelle tâche"
                    style={styles.input}
                />
                <button onClick={addTask} style={styles.addButton}>
                    Ajouter
                </button>
            </div>

            <div style={styles.taskList}>
                {tasks.map((task) => (
                    <div key={task.id} style={styles.taskItem}>
                        <span
                            style={{
                                ...styles.taskText,
                                textDecoration: task.completed ? 'line-through' : 'none',
                                color: task.completed ? '#28a745' : '#333',
                            }}
                        >
                            {task.text}
                        </span>
                        <div>
                            <button onClick={() => toggleTask(task.id)} style={styles.doneButton}>
                                {task.completed ? 'Annuler' : 'Réalisé'}
                            </button>
                            <button onClick={() => deleteTask(task.id)} style={styles.deleteButton}>
                                Supprimer
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

const styles = {
    container: {
        maxWidth: '600px',
        margin: '50px auto',
        padding: '40px',
        textAlign: 'center',
        backgroundColor: '#f8f9fa',
        borderRadius: '12px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        fontFamily: 'Arial, sans-serif',
    },
    title: {
        marginBottom: '30px',
        color: '#333'
    },
    inputGroup: {
        display: 'flex',
        justifyContent: 'center',
        gap: '10px',
        marginBottom: '20px',
    },
    input: {
        padding: '10px',
        width: '60%',
        border: '1px solid #ccc',
        borderRadius: '6px',
        fontSize: '16px',
    },
    addButton: {
        padding: '10px 20px',
        backgroundColor: '#007bff',
        color: '#fff',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
    },
    taskList: {
        marginTop: '20px',
        textAlign: 'left',
    },
    taskItem: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '12px',
        backgroundColor: '#fff',
        borderRadius: '8px',
        marginBottom: '10px',
        boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
    },
    taskText: {
        fontSize: '18px',
    },
    doneButton: {
        padding: '6px 12px',
        marginRight: '10px',
        backgroundColor: '#28a745',
        color: '#fff',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        fontSize: '14px'
    },
    deleteButton: {
        padding: '6px 12px',
        backgroundColor: '#dc3545',
        color: '#fff',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        fontSize: '14px'
    }
};
