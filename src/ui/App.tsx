import { useState } from "react";
import { search } from "../domain/attendance.ts";
import type { register } from "../application/register.ts";
const time = new Intl.DateTimeFormat("pt-BR", {
  hour: "2-digit",
  minute: "2-digit",
});
export function App({ app }: { app: ReturnType<typeof register> }) {
  const [{ list, saved, canUndo }, refresh] = useState(app.state);
  const [query, filter] = useState("");
  const [error, warn] = useState("");
  const rows = search(list, query);
  return (
    <main>
      <header>
        <span aria-hidden="true">✓</span> Registro de presença
      </header>
      <section>
        <div className="heading">
          <h1>Lista de presença</h1>
          <output aria-live="polite">
            {list.length} {list.length === 1 ? "pessoa" : "pessoas"}
          </output>
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            const form = event.currentTarget;
            try {
              refresh(app.add(String(new FormData(form).get("name"))));
              form.reset();
              warn("");
              filter("");
              form.querySelector("input")?.focus();
            } catch (e) {
              warn(e instanceof Error ? e.message : "Falha no registro.");
            }
          }}
        >
          <label htmlFor="name">Nome completo</label>
          <div className="entry">
            <input
              name="name"
              id="name"
              autoComplete="off"
              placeholder="Digite o nome"
              maxLength={100}
              required
            />
            <button>Registrar presença</button>
          </div>
        </form>
        {error && <p role="alert">{error}</p>}
        {!saved && (
          <p role="status">
            Armazenamento indisponível ou inválido. Confira a lista antes de
            fechar.
          </p>
        )}
      </section>
      <section>
        <div className="heading">
          <h2>Participantes</h2>
          {canUndo && (
            <button
              className="link"
              onClick={() => {
                refresh(app.undo());
                warn("");
              }}
            >
              Desfazer remoção
            </button>
          )}
        </div>
        {list.length > 0 && (
          <input
            type="search"
            aria-label="Buscar participante"
            placeholder="Buscar participante"
            value={query}
            onChange={(e) => filter(e.target.value)}
          />
        )}
        {rows.length === 0 && (
          <p className="empty">
            {list.length
              ? "Nenhum participante encontrado."
              : "A primeira presença aparecerá aqui."}
          </p>
        )}
        <ul>
          {rows.map((person) => (
            <li key={person.id}>
              <span className="avatar" aria-hidden="true">
                {Array.from(person.name)[0]?.toUpperCase()}
              </span>
              <strong>{person.name}</strong>
              <time dateTime={person.arrived}>
                {time.format(new Date(person.arrived))}
              </time>
              <button
                className="link"
                aria-label={"Remover " + person.name}
                onClick={() => {
                  refresh(app.remove(person.id));
                  warn("");
                }}
              >
                Remover
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
