//App.js
import { useState } from "react";
import KanbanColumn from "./components/KanbanColumn";
import "./App.css";

function App() {
  // columns : [{ title: string, items: [{ title, detail }] }]
  const [columns, setColumns] = useState([
    { title: "À faire", items: [] },
    { title: "En cours", items: [] },
  ]);
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [selectedColumn, setSelectedColumn] = useState(0);

  const addTask = () => {
    if (title.trim() === "") return;
    const newColumns = [...columns];
    newColumns[selectedColumn].items.push({ title, detail });
    setColumns(newColumns);
    setTitle("");
    setDetail("");
  };

  const deleteTask = (columnIndex, taskIndex) => {
    const newColumns = [...columns];
    newColumns[columnIndex].items.splice(taskIndex, 1);
    setColumns(newColumns);
  };

  const moveTask = (fromColumn, taskIndex, toColumn) => {
    if (Number.isNaN(toColumn)) return;
    const newColumns = [...columns];
    const task = newColumns[fromColumn].items[taskIndex];
    newColumns[fromColumn].items.splice(taskIndex, 1);
    newColumns[toColumn].items.push(task);
    setColumns(newColumns);
  };

  return (
    <div className="container">
      <h1 className="title">Todo List Étudiant (React)</h1>

      <div className="form-card">
        <div className="field">
          <label htmlFor="task-title">Titre de la tâche</label>
          <input
            id="task-title"
            type="text"
            placeholder="Ex: Faire les révisions"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="task-detail">Description</label>
          <textarea
            id="task-detail"
            placeholder="Détails optionnels"
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="task-column">Colonne</label>
          <select
            id="task-column"
            value={selectedColumn}
            onChange={(e) => setSelectedColumn(Number(e.target.value))}
          >
            {columns.map((col, idx) => (
              <option key={col.title} value={idx}>
                {col.title}
              </option>
            ))}
          </select>
        </div>

        <button className="primary" onClick={addTask}>
          Ajouter la tâche
        </button>
      </div>

      <div className="kanban-board">
        {columns.map((col, colIndex) => (
          <KanbanColumn
            key={col.title}
            title={col.title}
            items={col.items}
            columns={columns}
            onDelete={(taskIndex) => deleteTask(colIndex, taskIndex)}
            onMove={(taskIndex, targetColumn) =>
              moveTask(colIndex, taskIndex, targetColumn)
            }
          />
        ))}
      </div>
    </div>
  );
}

export default App;
