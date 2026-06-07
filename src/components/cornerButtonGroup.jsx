import './button.css';

function CornerButtonGroup({ buttons, onSelect }) {
  return (
    <div className="side-buttons">
      {buttons.map((button) => (
        <button
          key={button.id || button.className}
          className={`corner-btn ${button.className}`}
          onClick={() => onSelect && onSelect(button.id)}
        >
          {button.label}
        </button>
      ))}
    </div>
  );
}

export default CornerButtonGroup;