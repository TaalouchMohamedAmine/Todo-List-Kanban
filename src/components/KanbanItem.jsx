// KanbanItem.jsx
function KanbanItem({ title, detail, columns, onDelete, onMove }) {
  return (
    <div className="kanban-item">
      <div className="item-text">
        <strong>{title}</strong>
        {detail && <small>{detail}</small>}
      </div>

      <div className="item-actions">
        <select
          defaultValue=""
          onChange={(e) => onMove(Number(e.target.value))}
        >
          <option value="" disabled>
            Déplacer vers...
          </option>
          {columns.map((col, index) => (
            <option key={col.title} value={index}>
              {col.title}
            </option>
          ))}
        </select>
        <button className="danger" onClick={onDelete}>
          Supprimer
        </button>
      </div>
    </div>
  );
}

export default KanbanItem;
