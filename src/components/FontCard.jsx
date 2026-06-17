import { useFontContext } from "../FontContext.jsx";
import "./FontCard.css";

export default function FontCard({ font, layout = "small" }) {
  const { selectedFontId, setSelectedFontId } = useFontContext();
  const isSelected = selectedFontId === font.id;

  function handleSelect() {
    setSelectedFontId(font.id);
  }

  function handleKeyDown(event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleSelect();
    }
  }

  return (
    <article
      role="button"
      aria-pressed={isSelected}
      aria-label={`${font.label}, ${font["color-blind-label"]} card`}
      tabIndex={0}
      className={`font-card ${layout === "large" ? "font-card--large" : "font-card--small"} ${isSelected ? "font-card--selected" : ""}`}
      style={{ borderColor: font.color, opacity: isSelected ? 0.5 : 1 }}
      onClick={handleSelect}
      onKeyDown={handleKeyDown}
    >
      <div
        className={`font-card__badge ${layout === "large" ? "font-card__badge--large" : "font-card__badge--small"}`}
        style={{ background: font.color }}
      >
        <span className="font-card__letter">{font.abbr}</span>
      </div>

      {layout === "large" ? (
        <div className="font-card__content-large">
          <div className="font-card__label-row">
            <span className="font-card__label">{font.label}</span>
          </div>
        </div>
      ) : (
        <div className="font-card__details">
          <span className="font-card__label">{font.label}</span>
        </div>
      )}
    </article>
  );
}
