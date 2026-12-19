export type Attendee = Readonly<{ id: string; name: string; arrived: string }>;
export type Roster = readonly Attendee[];
export const clean = (name: string) => name.trim().replace(/\s+/gu, " ");
const fold = (value: string) =>
  clean(value).normalize("NFC").toLocaleLowerCase("pt-BR");
export function checkIn(list: Roster, person: Attendee): Roster {
  const name = clean(person.name);
  if (!name || name.length > 100)
    throw Error("Informe um nome de até 100 caracteres.");
  if (list.some((row) => row.id === person.id || fold(row.name) === fold(name)))
    throw Error("Essa pessoa já está na lista.");
  return [...list, { ...person, name }];
}
export function search(list: Roster, query: string): Roster {
  const term = fold(query);
  return list.filter((row) => fold(row.name).includes(term));
}
export function isRoster(input: unknown): input is Roster {
  if (!Array.isArray(input)) return false;
  const ids = new Set<string>(),
    names = new Set<string>();
  for (const row of input) {
    if (
      !row ||
      typeof row.id !== "string" ||
      !row.id ||
      typeof row.name !== "string" ||
      !clean(row.name) ||
      row.name.length > 100 ||
      typeof row.arrived !== "string" ||
      !Number.isFinite(Date.parse(row.arrived))
    )
      return false;
    if (ids.has(row.id) || names.has(fold(row.name))) return false;
    ids.add(row.id);
    names.add(fold(row.name));
  }
  return true;
}
