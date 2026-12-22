# Attendance List

Record attendance with check-in times, search the roster and undo accidental removals.

## Run locally

Use Node 24.18 or newer. Run `npm ci` and `npm run dev`, then open the local Vite URL. Interface text is in Portuguese. Names and timestamps remain in this browser until removed. Use fictitious names for demonstrations.

## Project structure

The domain validates names and searches the roster. The register receives a clock, an ID generator and a storage adapter. The React screen offers a single undo until the next change. The browser entry point provides the concrete dependencies.

## Verification

Run `npm test` and `npm run build`. To check persistence, register a name, reload, remove it and undo the removal.

<!-- fluxo -->
## Fluxo da aplicação

Registre a presença de Ana Lima e confira o horário. Ao remover o nome, a contagem volta a zero e a opção **Desfazer remoção** aparece na lista.

**1. Lista inicial**

![Lista inicial](docs/fluxo/1.png)

**2. Chegada de Ana Lima**

![Chegada de Ana Lima](docs/fluxo/2.png)

**3. Remoção com opção de desfazer**

![Remoção com opção de desfazer](docs/fluxo/3.png)
<!-- /fluxo -->
