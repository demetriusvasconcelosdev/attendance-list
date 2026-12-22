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

Digite o nome de quem chegou e selecione **Registrar presença**. A lista mostra o horário de entrada e atualiza a contagem.

**1. Lista antes da primeira presença**

![Lista antes da primeira presença](docs/fluxo/1.png)

**2. Ana Lima registrada com horário de chegada**

![Ana Lima registrada com horário de chegada](docs/fluxo/2.png)
<!-- /fluxo -->
