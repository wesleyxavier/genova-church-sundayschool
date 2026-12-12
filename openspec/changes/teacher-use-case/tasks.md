## 0. Branch
- [x] Create worktree `worktrees/feature/teacher-use-case` on branch `feature/teacher-use-case` from `develop`.

## 1. Domain & Unit Tests (TDD)
- [ ] Add/verify schedule swap with 1-minute cutoff validation in `app/lib/sundayschool-domain.ts`.
- [ ] Add/verify attendance recording, unified member/non-member registration, and lesson material attachment in `app/lib/sundayschool-domain.ts`.
- [ ] Write unit tests in `tests/unit/sundayschool-domain.test.ts` and run `npm test` (100% passing).

## 2. UI Pages
- [ ] Support schedule confirmation and teacher swap in `/escala`.
- [ ] Support attendance, visitor/non-member registration, and lesson material attachment in `/chamadas` and `/rooms/[id]`.
- [ ] Support unified member/non-member CRUD in `/members`.

## 3. E2E & Integration
- [ ] Create `tests/e2e/teacherUseCase.spec.ts` and run `npx playwright test` (0 failures).
- [ ] Commit in worktree, merge `--no-ff` into `develop`, remove worktree, and delete `feature/teacher-use-case`.
