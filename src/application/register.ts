import { checkIn, isRoster, type Roster } from "../domain/attendance.ts";
export interface Store {
  read(): unknown;
  write(list: Roster): void;
}
export function register(store: Store, now: () => Date, id: () => string) {
  let list: Roster = [];
  let previous: Roster | null = null;
  let saved = true;
  try {
    const data = store.read();
    if (isRoster(data)) list = data;
    else saved = false;
  } catch {
    saved = false;
  }
  function state() {
    return { list, saved, canUndo: previous !== null };
  }
  function commit(rows: Roster) {
    list = rows;
    try {
      store.write(rows);
      saved = true;
    } catch {
      saved = false;
    }
    return state();
  }
  return {
    state,
    add(name: string) {
      const rows = checkIn(list, {
        name,
        arrived: now().toISOString(),
        id: id(),
      });
      previous = null;
      return commit(rows);
    },
    remove(key: string) {
      const rows = list.filter((item) => item.id !== key);
      if (rows.length === list.length) return state();
      previous = list;
      return commit(rows);
    },
    undo() {
      if (!previous) return state();
      const rows = previous;
      previous = null;
      return commit(rows);
    },
  };
}
