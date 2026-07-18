# ✅ Architecture Validation Checklist

Use this checklist to ensure your code follows Clean Architecture principles.

---

## 📋 General Rules

### ✅ Layer Dependencies

- [ ] Domain layer has ZERO dependencies
- [ ] Application layer only imports from domain
- [ ] Infrastructure layer implements domain interfaces
- [ ] UI layer only imports from application + infrastructure instance
- [ ] Dependencies point inward (UI → App → Domain ← Infra)

### ✅ Firebase Isolation

- [ ] Firebase SDK only imported in `infrastructure/firebase/`
- [ ] No Firebase imports in `domain/`
- [ ] No Firebase imports in `application/`
- [ ] No Firebase imports in `features/`
- [ ] No Firebase imports in `hooks/`

---

## 📁 File Structure Validation

### Domain Layer (`domain/`)

```
domain/
├── models/
│   └── [Entity].ts      # Pure TypeScript interfaces
└── repositories/
    └── [Entity]Repository.ts  # Interface only
```

**Checklist:**

- [ ] Models have no external dependencies
- [ ] Models use JavaScript Date (not Firebase Timestamp)
- [ ] Repository files are interfaces only (no implementation)
- [ ] No infrastructure details in domain

### Application Layer (`application/`)

```
application/
└── useCases/
    ├── [action].ts      # One file per use case
    └── index.ts         # Barrel export
```

**Checklist:**

- [ ] Each use case is a single exported function
- [ ] Use cases receive repository as first parameter
- [ ] Business rules are explicit and documented
- [ ] No Firebase imports
- [ ] No direct database access

### Infrastructure Layer (`infrastructure/`)

```
infrastructure/
└── firebase/
    ├── Firebase[Entity]Repository.ts  # Implementation
    └── index.ts                       # Singleton instances
```

**Checklist:**

- [ ] Class implements domain repository interface
- [ ] All Firebase imports are here
- [ ] Converts between Firebase types and domain types
- [ ] Exports singleton instance

### UI Layer (`features/`, `hooks/`)

```
features/
└── [feature]/
    ├── components/
    ├── containers/
    └── routes.tsx

hooks/
└── use[Entity].ts
```

**Checklist:**

- [ ] Components call hooks only
- [ ] Hooks call use cases only
- [ ] No Firebase imports
- [ ] No business logic in components
- [ ] No repository imports

---

## 🔍 Code Review Questions

### When You See a New File

**Domain Model:**

- [ ] Is it a pure TypeScript interface/type?
- [ ] Does it use Date instead of Timestamp?
- [ ] Does it have any imports? (should be minimal)

**Repository Interface:**

- [ ] Is it just an interface (no implementation)?
- [ ] Are all methods async?
- [ ] Does it return domain models?

**Use Case:**

- [ ] Does it receive repository as parameter?
- [ ] Are business rules documented?
- [ ] Does it validate inputs?
- [ ] Does it throw descriptive errors?

**Infrastructure Implementation:**

- [ ] Does it implement a domain interface?
- [ ] Does it have `implements [Interface]`?
- [ ] Are Firebase imports only in this file?
- [ ] Does it convert Firebase types to domain types?

**React Hook:**

- [ ] Does it call use cases?
- [ ] Does it pass repository instance?
- [ ] Does it handle loading/error states?
- [ ] Is business logic absent?

**UI Component:**

- [ ] Does it only call hooks?
- [ ] Is Firebase import absent?
- [ ] Is repository import absent?
- [ ] Is use case import absent?

---

## 🚨 Red Flags

### Critical Violations

❌ **Firebase imported outside infrastructure/**

```typescript
// In features/feedback/SomeComponent.tsx
import { db } from '@/firebase'; // WRONG!
```

❌ **Business logic in component**

```typescript
function MyComponent() {
  if (title.length < 3) {
    // WRONG! Business rule in UI
    alert('Too short');
  }
}
```

❌ **Repository called directly from hook**

```typescript
export function useFeedbacks() {
  return useQuery({
    queryFn: () => feedbackRepository.getAll(), // WRONG! Skip use case
  });
}
```

❌ **Use case imports Firebase**

```typescript
// application/useCases/createFeedback.ts
import { db } from '@/firebase'; // WRONG!
```

### Minor Violations

⚠️ **Missing business validation in use case**

```typescript
export async function createFeedback(repo, data) {
  return repo.create(data); // Missing validation
}
```

⚠️ **Domain model importing infrastructure type**

```typescript
// domain/models/Feedback.ts
import { Timestamp } from 'firebase/firestore'; // Use Date instead
```

---

## ✅ Green Flags

### Good Patterns

✅ **Clean use case**

```typescript
export async function createFeedback(
  repository: FeedbackRepository,
  data: CreateFeedbackDTO,
): Promise<Feedback> {
  // Validation
  if (data.title.length < 3) {
    throw new Error('Title too short');
  }

  // Business logic
  return repository.create(data);
}
```

✅ **Clean hook**

```typescript
export function useCreateFeedback() {
  return useMutation({
    mutationFn: (data) => createFeedback(feedbackRepository, data), // Call use case
  });
}
```

✅ **Clean repository implementation**

```typescript
export class FirebaseFeedbackRepository implements FeedbackRepository {
  async create(data: CreateFeedbackDTO): Promise<Feedback> {
    const docRef = doc(collection(db, 'feedbacks'));
    await setDoc(docRef, this.toFirebaseDoc(data));
    return this.fromFirebaseDoc(docRef.id, data);
  }

  private toFirebaseDoc(data: Feedback) {
    /* conversion */
  }
  private fromFirebaseDoc(id: string, data: any) {
    /* conversion */
  }
}
```

---

## 🧪 Testing Checklist

### Unit Tests (Use Cases)

- [ ] Tests business logic without database
- [ ] Mocks repository interface
- [ ] Tests edge cases
- [ ] Tests validation rules

**Example:**

```typescript
it('should reject short titles', async () => {
  const mockRepo = { create: vi.fn() };
  await expect(createFeedback(mockRepo, { title: 'ab' })).rejects.toThrow();
});
```

### Integration Tests (Repository)

- [ ] Tests actual Firebase operations
- [ ] Uses Firebase emulator or test instance
- [ ] Tests data conversion
- [ ] Tests error handling

**Example:**

```typescript
it('should create and retrieve feedback', async () => {
  const repo = new FirebaseFeedbackRepository();
  const created = await repo.create({ title: 'Test' });
  const retrieved = await repo.getById(created.id);
  expect(retrieved.title).toBe('Test');
});
```

---

## 📊 Architecture Health Metrics

Run these checks regularly:

### Import Analysis

```bash
# Should return 0
grep -r "from 'firebase" src/domain/ src/application/ src/features/ src/hooks/

# Should only find files in infrastructure/
grep -r "from 'firebase" src/infrastructure/
```

### File Count Check

```bash
# Domain should be small and stable
find src/domain -type f | wc -l

# Infrastructure should match domain entities
find src/infrastructure -type f | wc -l

# Application should have many use cases
find src/application/useCases -type f | wc -l
```

---

## 🎯 Self-Review Checklist

Before submitting a PR, check:

### For New Features

- [ ] Created domain model
- [ ] Created repository interface
- [ ] Implemented Firebase repository
- [ ] Created use cases with business rules
- [ ] Created React hooks
- [ ] Updated UI to use hooks
- [ ] Added unit tests for use cases
- [ ] Added integration tests for repository
- [ ] Updated ARCHITECTURE.md if needed

### For Bug Fixes

- [ ] Identified which layer has the bug
- [ ] Fixed in appropriate layer
- [ ] Added test to prevent regression
- [ ] Verified no architecture violations

### For Refactoring

- [ ] Maintained layer boundaries
- [ ] Improved architecture compliance
- [ ] Did not mix architectural changes with features
- [ ] Updated documentation

---

## 🚀 Migration Checklist

When migrating existing code to Clean Architecture:

- [ ] Identify the entity (e.g., Feedback, Comment, User)
- [ ] Create domain model (pure interface)
- [ ] Create repository interface
- [ ] Extract Firebase code into repository implementation
- [ ] Move business logic to use cases
- [ ] Update hooks to call use cases
- [ ] Update UI to use hooks
- [ ] Remove old service files
- [ ] Add tests
- [ ] Update documentation

---

## 📈 Progress Tracking

| Feature  | Domain | Repository | Use Cases | Hooks | UI  | Tests | Status      |
| -------- | ------ | ---------- | --------- | ----- | --- | ----- | ----------- |
| Feedback | ✅     | ✅         | ✅        | ✅    | ✅  | ✅    | ✅ Complete |
| Comments | ✅     | ✅         | ✅        | ✅    | ✅  | ✅    | ✅ Complete |
| Roadmap  | ✅ (reusa Feedback) | ✅ | ✅        | ✅    | ✅  | ✅    | ✅ Complete |
| Auth     | ❌     | ❌         | ❌        | ⚠️ (hook) | ✅ | ❌   | 🔄 Pending (funcional, mas fora da Clean Architecture) |

> **Nota (jul/2026):** Suggestions (filtro por status/categoria + sort + contagem de comentários), Roadmap (3 colunas ordenadas por upvotes) e Edit/Delete de feedback estão implementados e cobertos por testes de use case. O único débito arquitetural restante é migrar **Auth** para Clean Architecture (criar `domain/models/User`, `AuthRepository`, use cases e remover o import de `firebase/auth` do `UserContext`). Hoje o Auth funciona via `useAuthState` + `firebaseAuth` service.

---

## 🆘 Getting Help

If you're unsure about architecture decisions:

1. Check [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed explanation
2. Look at existing feedback feature as reference
3. Review [QUICK_START.md](./QUICK_START.md) for examples
4. Ask in architecture channel

---

**Remember:** Architecture is a means to an end. The goal is maintainable, testable, and scalable code. When in doubt, ask: "Will this make the code easier to change in the future?"
