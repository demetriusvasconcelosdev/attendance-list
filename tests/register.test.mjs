import test from "node:test";
import assert from "node:assert/strict";
import { register } from "../src/application/register.ts";
import { search } from "../src/domain/attendance.ts";
function fixture() {
  let saved = [];
  let next = 0;
  const store = { read: () => saved, write: (rows) => (saved = rows) };
  return () =>
    register(
      store,
      () => new Date("2026-02-01T12:00:00Z"),
      () => String(++next),
    );
}
test("normalize names, reject duplicates and restore the roster", () => {
  const open = fixture();
  const app = open();
  assert.throws(() => app.add("   "));
  const rows = app.add(" Ana   Júlia ").list;
  assert.throws(() => app.add("ANA JÚLIA"));
  assert.equal(rows[0].name, "Ana Júlia");
  assert.equal(rows[0].arrived, "2026-02-01T12:00:00.000Z");
  assert.equal(search(open().state().list, "jú").length, 1);
});
test("undo restores the original order and never discards a later check-in", () => {
  const app = fixture()();
  app.add("Ana");
  const prior = app.add("Bia").list;
  assert.equal(app.remove("1").list.length, 1);
  assert.deepEqual(app.undo().list, prior);
  app.remove("1");
  app.add("Caio");
  assert.equal(app.undo().list[1].name, "Caio");
});
test("continue in memory when saved data is invalid and writes fail", () => {
  const app = register(
    {
      read: () => [null],
      write: () => {
        throw Error();
      },
    },
    () => new Date(),
    () => "a",
  );
  assert.equal(app.state().saved, false);
  assert.equal(app.add("Bia").list.length, 1);
  assert.equal(app.state().saved, false);
});
