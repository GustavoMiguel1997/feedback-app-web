# 🏗️ Feedback App - Architecture Documentation

## 📋 Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Why This Architecture](#why-this-architecture)
3. [Layer Separation](#layer-separation)
4. [Firebase Isolation Strategy](#firebase-isolation-strategy)
5. [Trade-offs and Decisions](#trade-offs-and-decisions)
6. [Future Extension Strategy](#future-extension-strategy)
7. [Migration Path](#migration-path)

---

## 🎯 Architecture Overview

This project implements **Clean Architecture principles** within a **feature-based UI structure**.

### Current Structure

```
src/
├── domain/              # Business entities and contracts
│   ├── models/          # Pure domain models (no Firebase)
│   └── repositories/    # Repository interfaces
│
├── application/         # Business logic orchestration
│   └── useCases/        # Use cases (business rules)
│
├── infrastructure/      # External systems integration
│   └── firebase/        # Firebase implementation (ONLY)
│
├── features/            # UI features (preserved structure)
│   ├── auth/
│   ├── feedback/
│   ├── roadmap/
│   └── suggestions/
│
├── hooks/               # React hooks (UI state management)
├── providers/           # React context providers
├── components/          # Shared UI components
└── types/               # TypeScript types
```

### Dependency Flow

```
UI Components (features/)
      ↓
React Hooks (hooks/)
      ↓
Use Cases (application/)
      ↓
Repository Interface (domain/)
      ↓
Firebase Implementation (infrastructure/)
```

**Key Principle:** Dependencies point inward. Infrastructure depends on domain, never the reverse.

---

## 🤔 Why This Architecture?

### Problem We're Solving

**Before:**

- UI components directly imported Firebase SDK
- Business logic mixed with infrastructure code
- Impossible to test without Firebase
- Cannot replace Firebase without refactoring everything
- Tight coupling between features and database

**After:**

- Firebase isolated in infrastructure layer
- Clear separation of concerns
- Testable business logic
- Easy to replace data source
- Maintainable and scalable

### Real-World Benefits

1. **Replace Firebase Tomorrow**
   - Implement new repository (e.g., `RestApiFeedbackRepository`)
   - Change one line: `feedbackRepository = new RestApiFeedbackRepository()`
   - Zero changes in UI or business logic

2. **Test Without Firebase**
   - Mock the repository interface
   - Test use cases independently
   - No need for Firebase emulator in unit tests

3. **Business Rules Are Explicit**
   - All rules live in `application/useCases/`
   - Easy to find and modify
   - Self-documenting code

4. **Team Scalability**
   - Frontend devs work on UI (features/)
   - Backend devs work on infrastructure/
   - Business analysts review use cases
   - Clear boundaries prevent conflicts

---

## 🧱 Layer Separation

### 1. Domain Layer (`domain/`)

**Purpose:** Define core business entities and contracts.

**Rules:**

- ✅ Pure TypeScript/JavaScript
- ✅ No external library imports
- ✅ No Firebase, no React, no frameworks
- ✅ Only interfaces and types

**Example:**

```typescript
// domain/models/Feedback.ts
export interface Feedback {
  id?: string;
  title: string;
  category: FeedbackCategory;
  // ... pure business data
}

// domain/repositories/FeedbackRepository.ts
export interface FeedbackRepository {
  getAll(): Promise<Feedback[]>;
  create(data: CreateFeedbackDTO): Promise<Feedback>;
}
```

**Why:** Domain models are stable. Infrastructure changes, domain doesn't.

---

### 2. Application Layer (`application/`)

**Purpose:** Orchestrate business logic through use cases.

**Rules:**

- ✅ Receives repository as dependency
- ✅ Applies business rules
- ✅ Validates input
- ✅ Coordinates between repositories
- ❌ NO Firebase imports
- ❌ NO direct database access

**Example:**

```typescript
// application/useCases/toggleUpvote.ts
export async function toggleUpvote(
  repository: FeedbackRepository,
  feedbackId: string,
  userId: string,
): Promise<void> {
  // Business rule: user cannot upvote their own feedback
  const feedback = await repository.getById(feedbackId);
  if (feedback.authorId === userId) {
    throw new Error('You cannot upvote your own feedback');
  }

  await repository.toggleUpvote(feedbackId, userId);
}
```

**Why:** Business logic is centralized, testable, and reusable.

---

### 3. Infrastructure Layer (`infrastructure/`)

**Purpose:** Implement repository interfaces using concrete technologies.

**Rules:**

- ✅ Implements domain repository interfaces
- ✅ ONLY place that imports Firebase SDK
- ✅ Handles data mapping (Firebase Timestamp → Date)
- ✅ Manages connections, transactions, etc.

**Example:**

```typescript
// infrastructure/firebase/FirebaseFeedbackRepository.ts
export class FirebaseFeedbackRepository implements FeedbackRepository {
  async getAll(): Promise<Feedback[]> {
    // Firebase-specific implementation
    const snapshot = await getDocs(collection(db, 'feedbacks'));
    return snapshot.docs.map((doc) => this.fromFirebaseDoc(doc));
  }
}
```

**Why:** Infrastructure details are isolated and replaceable.

---

### 4. UI Layer (`features/`, `hooks/`)

**Purpose:** Present data and handle user interactions.

**Rules:**

- ✅ Call use cases through hooks
- ✅ Manage UI state (loading, error)
- ✅ Handle React Query cache
- ❌ NO Firebase imports
- ❌ NO business logic
- ❌ NO direct repository access

**Example:**

```typescript
// hooks/useFeedbacks.ts
export function useFeedbacks() {
  const user = useUser();

  return useQuery({
    queryKey: ['feedbacks', user?.uid],
    queryFn: () => {
      // Call use case, passing repository
      return getFeedbacksWithUserUpvote(feedbackRepository, user.uid);
    },
  });
}
```

**Why:** UI concerns separated from business logic.

---

## 🔥 Firebase Isolation Strategy

### The Problem

Firebase was everywhere:

```typescript
// ❌ BAD: Direct Firebase import in UI
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/firebase';

function MyComponent() {
  const data = await getDocs(collection(db, 'feedbacks'));
}
```

### The Solution

Firebase only in infrastructure:

```typescript
// ✅ GOOD: UI calls use case
function MyComponent() {
  const { data } = useFeedbacks(); // Hook calls use case
}

// Use case receives repository
getFeedbacksWithUserUpvote(repository, userId);

// Repository implementation uses Firebase
class FirebaseFeedbackRepository {
  // Firebase code here
}
```

### Benefits

1. **Single Point of Change**
   - All Firebase code in one place
   - Easy to find and modify

2. **Alternative Implementations**
   - `FirebaseFeedbackRepository` (current)
   - `RestApiFeedbackRepository` (future)
   - `LocalStorageFeedbackRepository` (for testing)
   - `MockFeedbackRepository` (for unit tests)

3. **No Lock-in**
   - Not locked into Firebase
   - Can migrate gradually
   - Can run multiple backends simultaneously

---

## ⚖️ Trade-offs and Decisions

### What We Chose

| Decision                 | Trade-off        | Rationale                           |
| ------------------------ | ---------------- | ----------------------------------- |
| **Feature-based UI**     | More boilerplate | Matches team's mental model         |
| **No DI framework**      | Manual injection | Simplicity over enterprise patterns |
| **Singleton repository** | Less flexible    | Pragmatic for frontend apps         |
| **Date over Timestamp**  | Mapping overhead | Domain independence                 |
| **Use cases per action** | More files       | Explicit and testable               |

### What We Avoided

❌ **Abstract Factories** - Frontend doesn't need factory patterns
❌ **Dependency Injection Framework** - Overkill for frontend
❌ **Multiple Aggregates** - Not a microservices backend
❌ **Event Sourcing** - Unnecessary complexity
❌ **CQRS** - Read/write split not needed yet

**Philosophy:** Architecture should add clarity, not complexity.

---

## 🚀 Future Extension Strategy

### Adding Pagination

**Domain:**

```typescript
interface FeedbackRepository {
  getAll(limit?: number, cursor?: string): Promise<PaginatedResult<Feedback>>;
}
```

**Application:**

```typescript
export async function getFeedbacks(
  repository: FeedbackRepository,
  page: number,
) {
  return repository.getAll(20, calculateCursor(page));
}
```

**Infrastructure:**

```typescript
class FirebaseFeedbackRepository {
  async getAll(limit, cursor) {
    // Firebase pagination logic
  }
}
```

**UI:** No changes needed! Use case handles it.

---

### Adding User Roles

**Domain:**

```typescript
interface User {
  id: string;
  role: 'admin' | 'user';
}
```

**Application:**

```typescript
export async function deleteFeedback(
  repository: FeedbackRepository,
  feedbackId: string,
  user: User,
) {
  // Business rule: only admin or author can delete
  const feedback = await repository.getById(feedbackId);

  if (user.role !== 'admin' && feedback.authorId !== user.id) {
    throw new Error('Permission denied');
  }

  await repository.delete(feedbackId);
}
```

**Infrastructure:** No changes needed!

---

### Replacing Firebase with REST API

**Step 1:** Implement new repository

```typescript
class RestApiFeedbackRepository implements FeedbackRepository {
  async getAll(): Promise<Feedback[]> {
    const response = await fetch('/api/feedbacks');
    return response.json();
  }
}
```

**Step 2:** Change one line

```typescript
// infrastructure/firebase/index.ts
export const feedbackRepository = new RestApiFeedbackRepository();
// export const feedbackRepository = new FirebaseFeedbackRepository();
```

**Step 3:** Done! Everything else works unchanged.

---

## 🛤️ Migration Path

### Current State (Feedback Feature)

✅ **Completed:**

- Domain models created
- Repository interface defined
- Firebase implementation isolated
- Use cases implemented
- Hooks refactored
- UI components updated

### Next Steps

1. **Auth Feature**
   - Create `domain/models/User.ts`
   - Create `domain/repositories/AuthRepository.ts`
   - Implement `FirebaseAuthRepository`
   - Create auth use cases
   - Refactor hooks

2. **Roadmap Feature**
   - Extend `FeedbackRepository` with status filtering
   - Create `getRoadmapFeedbacks` use case
   - Refactor UI

3. **Comments Feature**
   - Create `domain/models/Comment.ts`
   - Create `CommentRepository`
   - Implement Firebase version
   - Create use cases

### Migration Strategy

**Phase 1:** Feedback (✅ Done)
**Phase 2:** Auth (Next)
**Phase 3:** Comments
**Phase 4:** Roadmap
**Phase 5:** Remove old services

**Timeline:** Migrate one feature per sprint. No big bang refactor.

---

## 📊 Architecture Validation

### How to Verify Architecture Compliance

**✅ Good Signs:**

```typescript
// UI imports use cases
import { createFeedback } from '@/application/useCases';

// Use case imports domain
import { FeedbackRepository } from '@/domain/repositories';

// Infrastructure imports Firebase
import { collection } from 'firebase/firestore';
```

**❌ Bad Signs:**

```typescript
// UI imports Firebase - WRONG!
import { db } from '@/firebase';

// Use case imports Firebase - WRONG!
import { getDocs } from 'firebase/firestore';

// Domain imports infrastructure - WRONG!
import { FirebaseFeedbackRepository } from '@/infrastructure';
```

### Testing Strategy

**Unit Tests:** Use cases with mock repositories
**Integration Tests:** Full flow with Firebase emulator
**E2E Tests:** UI interactions

---

## 🎓 Learning Resources

### Internal Documentation

- [ARCHITECTURE_INSTRUCTIONS.md](./ARCHITECTURE_INSTRUCTIONS.md) - Development guidelines
- Use case files - Each contains inline documentation

### External References

- [Clean Architecture (Robert Martin)](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Domain-Driven Design](https://martinfowler.com/bliki/DomainDrivenDesign.html)
- [Hexagonal Architecture](https://alistair.cockburn.us/hexagonal-architecture/)

---

## 🎯 Architecture Principles

### The Golden Rules

1. **Domain Independence**
   - Domain models have zero dependencies
   - They define the business, not technology

2. **Infrastructure Isolation**
   - Firebase only in `infrastructure/`
   - Implementations are swappable

3. **Use Cases Own Business Logic**
   - Not in UI
   - Not in repositories
   - In one clear place

4. **Feature-Based UI Preserved**
   - Team's mental model maintained
   - UI organization unchanged
   - Architecture added above it

5. **Pragmatic, Not Dogmatic**
   - Clean enough, not perfectly clean
   - Practical over theoretical
   - Evolve as needed

---

## 🤝 Contributing

When adding new features:

1. **Start with domain** - What's the business entity?
2. **Define repository interface** - What operations do we need?
3. **Implement infrastructure** - How does it work with Firebase?
4. **Create use cases** - What are the business rules?
5. **Build UI** - How do users interact with it?

---

## 📝 Glossary

- **Domain:** Core business logic and entities
- **Use Case:** Single business operation (e.g., "Create Feedback")
- **Repository:** Contract for data operations
- **Infrastructure:** Concrete technology implementation
- **DTO:** Data Transfer Object (input/output shapes)

---

## 📧 Questions?

Refer to:

- [ARCHITECTURE_INSTRUCTIONS.md](./ARCHITECTURE_INSTRUCTIONS.md)
- Use case implementations for examples
- Team architecture discussions

---

**Last Updated:** February 2026  
**Architecture Version:** 1.0  
**Status:** ✅ Production Ready (Feedback feature)
