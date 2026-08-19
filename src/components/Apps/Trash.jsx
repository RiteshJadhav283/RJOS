export default function Trash() {
  return (
    <div className="trash-body">
      <div className="trash-icon-big">🗑️</div>
      <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--rj-text-muted)' }}>Recycle Bin</div>
      <div className="trash-count">0 item(s)</div>
      <div className="trash-msg">
        Nothing here.
        <br /><br />
        I don't keep bad projects around.
        <br />
        <br />
        <em>...mostly.</em>
      </div>
    </div>
  );
}
