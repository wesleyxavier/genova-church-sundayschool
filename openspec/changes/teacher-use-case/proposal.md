# Proposal: Teacher Use Case (Visão Professor)

## Context
The Sunday School app (`genova-church-sundayschool`) needs the complete happy-path flow for the **Visão Professor** (Teacher View):
- Access **Minhas escalas** (`/escala`) and confirm Sunday class and time.
- Perform **troca de escala** (schedule swap) with another teacher, enforcing the business rule: a teacher can swap up to 1 minute before the start of their moment; after that, only an administrator can swap.
- In the room (`/chamadas` or `/rooms/[id]`), open **Chamada** (attendance), mark enrolled students present, register a visitor/non-member through the unified CRUD screen (members and non-members), and attach lesson material.

## Scope
- Domain logic in `app/lib/sundayschool-domain.ts` and unit tests in `tests/unit/sundayschool-domain.test.ts`.
- UI pages `/escala`, `/chamadas`, `/rooms/[id]`, `/members` supporting the full teacher flow.
- E2E test in `tests/e2e/teacherUseCase.spec.ts` covering the happy path.
