-- Varias zonas por tarea («Fregar el suelo» en Dormitorio y Salón).
-- tasks.zone_id se mantiene como la primera zona, para que una PWA vieja en caché siga viendo
-- algo coherente; la lista completa vive aquí.
-- WITHOUT ROWID: las inserciones aquí no tocan last_insert_rowid().
CREATE TABLE IF NOT EXISTS task_zones (
  task_id  INTEGER NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  zone_id  INTEGER NOT NULL REFERENCES zones(id) ON DELETE CASCADE,
  PRIMARY KEY (task_id, zone_id)
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS task_zones_zone ON task_zones(zone_id);

-- La zona que ya tenía cada tarea pasa a la tabla nueva.
INSERT OR IGNORE INTO task_zones (task_id, zone_id)
  SELECT id, zone_id FROM tasks WHERE zone_id IS NOT NULL AND zone_id IN (SELECT id FROM zones);
