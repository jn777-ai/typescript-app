import { useState } from 'react';
import './App.css';

type Task = {
  id: number;
  text: string;
  done: boolean;
};

type Filter = 'all' | 'done' | 'undone';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState<Filter>('all');

  const handleAdd = () => {
    if (!input.trim()) return;

    const newTask: Task = {
      id: Date.now(),
      text: input,
      done: false,
    };

    setTasks([newTask, ...tasks]);
    setInput('');
  };

  const handleToggle = (id: number) => {
    const newTasks = tasks.map((task) =>
      task.id === id ? { ...task, done: !task.done } : task
    );
    setTasks(newTasks);
  };

  const handleDelete = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'done') return task.done;
    if (filter === 'undone') return !task.done;
    return true;
  });
  const handleDeleteDoneTasks = () => {
  setTasks(tasks.filter((task) => !task.done));
  };



  const totalCount = tasks.length;
  const doneCount = tasks.filter((task) => task.done).length;
  const undoneCount = tasks.filter((task) => !task.done).length;

  const progress =
  totalCount === 0 ? 0 : Math.round((doneCount / totalCount) * 100);


  return (
    <div className="container">
      <h1>やるべきタスク</h1>

      
      <div className="stats">
        <p>全体：{totalCount} 件</p>
        <p>完了：{doneCount} 件</p>
        <p>未完了：{undoneCount} 件</p>
      </div>
      <div className="progress-bar">
      <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <p className="progress-text">進捗率：{progress}%</p>


      <div className="form">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="タスクを入力"
        />
        <button onClick={handleAdd}>追加</button>
      </div>

      <div className="filters">
        <button onClick={() => setFilter('all')}>全体</button>
        <button onClick={() => setFilter('undone')}>完了</button>
        <button onClick={() => setFilter('done')}>未完了</button>
      </div>

      <ul>
        {filteredTasks.map((task) => (
          <li key={task.id}>
            <label>
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => handleToggle(task.id)}
              />
              <span className={task.done ? 'done' : ''}>{task.text}</span>
            </label>
            <button onClick={() => handleDelete(task.id)}>削除</button>
          </li>
        ))}
      </ul>

      <button className="delete-all-btn" onClick={handleDeleteDoneTasks}>
        完了済みを削除
      </button>

    </div>
  );
}

export default App;

