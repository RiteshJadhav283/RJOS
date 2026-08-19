import { useEffect } from 'react';
import { useOS } from '../../context/OSContext';

export default function Notifications() {
  const { state, dispatch } = useOS();

  const remove = (id) => dispatch({ type: 'REMOVE_NOTIFICATION', id });

  useEffect(() => {
    state.notifications.forEach(n => {
      const t = setTimeout(() => remove(n.id), n.duration || 4000);
      return () => clearTimeout(t);
    });
  }, [state.notifications]);

  return (
    <div className="notifications-container" aria-live="polite">
      {state.notifications.map(n => (
        <div key={n.id} className="notif">
          <div className="notif-header">
            <span>{n.title || 'RJOS'}</span>
            <button className="notif-close" onClick={() => remove(n.id)} aria-label="Close notification">✕</button>
          </div>
          <div className="notif-body">{n.message}</div>
          <div className="notif-progress">
            <div
              className="notif-progress-fill"
              style={{ animationDuration: `${n.duration || 4000}ms` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
