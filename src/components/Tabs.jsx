import "./Tabs.css";

export default function Tabs({ items, activeId, onChange }) {
  return (
    <div className="tabs" role="tablist" aria-label="Font categories">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          className={item.id === activeId ? "tabs__button tabs__button--active" : "tabs__button"}
          role="tab"
          aria-selected={item.id === activeId}
          tabIndex={0}
          onClick={() => onChange(item.id)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              onChange(item.id);
            }
          }}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
