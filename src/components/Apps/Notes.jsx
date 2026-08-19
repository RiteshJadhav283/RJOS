import { notes } from '../../data/portfolioData';

export default function Notes() {
  return (
    <div className="notes-body selectable">
      {notes.map((note, i) => (
        <div key={i}>
          <div className="notes-title">{note.title}</div>
          <div className="notes-date">— {note.date}</div>
          {note.content.map((line, j) => (
            <div key={j} className="notes-line">{line}</div>
          ))}
          {i < notes.length - 1 && <div className="notes-sep" />}
        </div>
      ))}
    </div>
  );
}
