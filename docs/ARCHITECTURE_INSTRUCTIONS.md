# 🚀 Feedback App – Architecture Instructions

## 🎯 Project Goal

This project must evolve from a functional feature-based frontend into an architected frontend system.

The current structure is feature-oriented:

src/
├── features/
│ ├── auth
│ ├── feedback
│ ├── roadmap
│ ├── suggestions
│ └── routes.ts

This structure must be preserved.

However, business logic and infrastructure must be separated into proper layers.

The goal is:

- Maintain feature-based UI organization
- Introduce architectural layering
- Isolate Firebase as infrastructure
- Prevent UI from depending directly on Firebase
- Improve scalability and maintainability

---

# 🧠 Layered Architecture Model (Mandatory)

We will keep feature-based UI.

But we introduce architectural layers ABOVE it:

UI Layer (features/)
↓
Application Layer (use cases)
↓
Domain Layer (models + repository interfaces)
↓
Infrastructure Layer (Firebase implementation)

UI must NEVER directly import Firebase.

---

# 📦 Folder Structure Target

src/
├── domain/
│ ├── models/
│ ├── repositories/
│ └── types/
│
├── application/
│ └── useCases/
│
├── infrastructure/
│ └── firebase/
│
├── features/
│ ├── auth
│ ├── feedback
│ ├── roadmap
│ └── suggestions
│
├── hooks/
├── providers/
├── contexts/
├── theme/
├── shared/

The existing feature structure must remain intact.

---

# 🔥 Rules for Feedback Feature

Currently:
features/feedback likely contains:

- Page
- Components
- useFeedback hook

This must evolve as follows:

Component
↓
useFeedback (UI hook)
↓
UseCase (application layer)
↓
FeedbackRepository (domain interface)
↓
FirebaseFeedbackRepository (infrastructure implementation)

---

# 🧩 Domain Layer Rules

- No React imports.
- No Firebase imports.
- Only business rules and interfaces.

Example:

domain/repositories/FeedbackRepository.ts

```ts
export interface FeedbackRepository {
  create(data: Feedback): Promise<void>;
  getAll(): Promise<Feedback[]>;
}
```
