import { Link } from 'wouter';
import { zoneLabel } from '../i18n';
import { useLoaded } from '../store';
import { Icon } from '../ui';
import { taskMeta } from './Today';

/** Todas las tareas agrupadas por zona, para editarlas. */
export function Tasks() {
  const { state, t, lang } = useLoaded();
  const zones = [...state.zones.map((z) => ({ id: z.id as number | null, name: zoneLabel(z.name, lang) })), { id: null, name: t.noZone }];
  const byName = (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name);

  return (
    <div className="screen">
      <div className="header">
        <h1>{t.tasks}</h1>
        <Link href="/tasks/new" className="fab" aria-label={t.newTask}>
          {Icon.plus()}
        </Link>
      </div>

      <Link href="/zones" className="text-btn" style={{ alignSelf: 'flex-start', textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>
        {t.editZones}
      </Link>

      {state.tasks.length === 0 && (
        <div className="empty">
          <h2>{t.emptyTitle}</h2>
          <p>{t.emptyBody}</p>
        </div>
      )}

      {zones.map((z) => {
        // Una tarea con varias zonas sale en el grupo de cada una.
        const items = state.tasks
          .filter((x) => (z.id === null ? !x.zone_ids.some((id) => state.zones.some((y) => y.id === id)) : x.zone_ids.includes(z.id)))
          .sort(byName);
        if (!items.length) return null;
        return (
          <section key={z.id ?? 'none'} className="group">
            <div className="section-label">{z.name}</div>
            {items.map((x) => (
              <Link key={x.id} href={`/tasks/${x.id}`} className="task">
                <div className="task-main">
                  <div className="task-title">
                    <b>{x.name}</b>
                  </div>
                  <div className="task-meta">{taskMeta(x, t, state)}</div>
                </div>
                <span className={`c-${x.status}`}>{Icon.right()}</span>
              </Link>
            ))}
          </section>
        );
      })}
    </div>
  );
}
