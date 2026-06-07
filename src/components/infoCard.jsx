function InfoCard({ title, children, className = '', onClose }) {
  return (
    <div className={`profile-text-box ${className}`.trim()}>
      {onClose && (
        <button className="info-close" onClick={onClose} aria-label="close">×</button>
      )}
      <h3>{title}</h3>
      <div className="profile-text-content">{children}</div>
    </div>
  );
}

export default InfoCard;