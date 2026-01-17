// KanbanColumn.jsx
import KanbanItem from "./KanbanItem";

function KanbanColumn({ title, items, columns, onDelete, onMove }) {
  return (
    <div className="kanban-column">
      <div className="kanban-title">
        {title} ({items.length})
      </div>
      {items.length === 0 && <p className="empty">Aucune tâche</p>}
      {items.map((item, index) => (
        <KanbanItem
          key={`${item.title}-${index}`}
          title={item.title}
          detail={item.detail}
          columns={columns}
          onDelete={() => onDelete(index)}
          onMove={(toColumn) => onMove(index, toColumn)}
        />
      ))}
    </div>
  );
}

export default KanbanColumn;
