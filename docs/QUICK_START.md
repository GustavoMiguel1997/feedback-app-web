# 🎯 Quick Start Guide - Layered Architecture

## TL;DR

This project uses Clean Architecture. Here's what you need to know:

**Rule #1:** UI never imports Firebase directly
**Rule #2:** Business logic lives in use cases
**Rule #3:** Firebase code lives only in `infrastructure/`

---

## 📁 Where Things Go

```
domain/         → What is the data? (models, interfaces)
application/    → What can we do? (use cases, business rules)
infrastructure/ → How do we store it? (Firebase, REST API, etc.)
features/       → What does the user see? (UI components)
hooks/          → How does UI connect? (React hooks)
```

---

## 🚀 Adding a New Feature (Step-by-Step)

### Example: Adding "Comments" feature

#### 1. Define Domain Model

```typescript
// domain/models/Comment.ts
export interface Comment {
  id?: string;
  feedbackId: string;
  authorId: string;
  content: string;
  createdAt: Date;
}
```

#### 2. Define Repository Interface

```typescript
// domain/repositories/CommentRepository.ts
export interface CommentRepository {
  getByFeedbackId(feedbackId: string): Promise<Comment[]>;
  create(data: CreateCommentDTO): Promise<Comment>;
  delete(id: string): Promise<void>;
}
```

#### 3. Implement Firebase Repository

```typescript
// infrastructure/firebase/FirebaseCommentRepository.ts
export class FirebaseCommentRepository implements CommentRepository {
  async getByFeedbackId(feedbackId: string): Promise<Comment[]> {
    // Firebase implementation here
    const snapshot = await getDocs(
      query(collection(db, 'comments'), where('feedbackId', '==', feedbackId)),
    );
    return snapshot.docs.map((doc) => this.mapToComment(doc));
  }
}
```

#### 4. Create Use Cases

```typescript
// application/useCases/createComment.ts
export async function createComment(
  repository: CommentRepository,
  feedbackId: string,
  userId: string,
  content: string,
): Promise<Comment> {
  // Business rules
  if (content.length > 250) {
    throw new Error('Comment too long');
  }

  return repository.create({ feedbackId, authorId: userId, content });
}
```

#### 5. Create React Hook

```typescript
// hooks/useComments.ts
export function useComments(feedbackId: string) {
  return useQuery({
    queryKey: ['comments', feedbackId],
    queryFn: () => getCommentsByFeedback(commentRepository, feedbackId),
  });
}
```

#### 6. Use in UI

```typescript
// features/feedback/components/CommentList.tsx
function CommentList({ feedbackId }) {
  const { data: comments } = useComments(feedbackId);
  return <div>{comments.map(c => <Comment key={c.id} {...c} />)}</div>;
}
```

---

## ✅ Architecture Checklist

When creating new code, ask yourself:

- [ ] Does my UI component import Firebase? ❌ NO
- [ ] Does my use case import Firebase? ❌ NO
- [ ] Are my business rules in use cases? ✅ YES
- [ ] Is my repository an interface? ✅ YES
- [ ] Does only infrastructure import Firebase? ✅ YES

---

## 🔍 Code Examples

### ✅ CORRECT Pattern

```typescript
// UI Component
function CreateFeedback() {
  const { mutate } = useCreateFeedback(); // Hook

  const handleSubmit = (data) => {
    mutate(data); // Calls hook
  };
}

// Hook
export function useCreateFeedback() {
  return useMutation({
    mutationFn: (data) => createFeedback(feedbackRepository, data), // Calls use case
  });
}

// Use Case
export async function createFeedback(
  repository: FeedbackRepository,
  data: CreateFeedbackDTO,
) {
  // Business rules here
  return repository.create(data); // Calls repository
}

// Infrastructure
class FirebaseFeedbackRepository {
  async create(data) {
    await setDoc(doc(db, 'feedbacks'), data); // Firebase here
  }
}
```

### ❌ WRONG Pattern

```typescript
// UI Component importing Firebase - WRONG!
import { db } from '@/firebase';
import { collection, addDoc } from 'firebase/firestore';

function CreateFeedback() {
  const handleSubmit = async (data) => {
    await addDoc(collection(db, 'feedbacks'), data); // Direct Firebase call
  };
}
```

---

## 🎨 Architecture Flow Diagram

```
┌─────────────────┐
│   UI Component  │ (features/)
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│   React Hook    │ (hooks/)
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│    Use Case     │ (application/)
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│ Repository (I)  │ (domain/)
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│ Firebase Repo   │ (infrastructure/)
└─────────────────┘
```

---

## 🧪 Testing Strategy

### Unit Tests (Use Cases)

```typescript
describe('createFeedback', () => {
  it('should validate title length', async () => {
    const mockRepo = { create: vi.fn() };

    await expect(
      createFeedback(mockRepo, { title: 'AB', ... })
    ).rejects.toThrow('Title too short');
  });
});
```

### Integration Tests (Repository)

```typescript
describe('FirebaseFeedbackRepository', () => {
  it('should create feedback', async () => {
    const repo = new FirebaseFeedbackRepository();
    const feedback = await repo.create({ title: 'Test' });
    expect(feedback.id).toBeDefined();
  });
});
```

---

## 🚨 Common Mistakes

| ❌ Wrong                        | ✅ Right                          |
| ------------------------------- | --------------------------------- |
| UI imports Firebase             | UI imports hooks                  |
| Business logic in component     | Business logic in use case        |
| Firebase in multiple files      | Firebase only in infrastructure   |
| Direct repository calls from UI | UI → Hook → Use Case → Repository |

---

## 📚 Further Reading

- [ARCHITECTURE.md](./ARCHITECTURE.md) - Full architecture documentation
- [ARCHITECTURE_INSTRUCTIONS.md](./ARCHITECTURE_INSTRUCTIONS.md) - Development guidelines
- Use case files contain inline examples

---

## 🆘 Help

**Q: Where do I put validation?**
A: In use cases (application layer)

**Q: Can I call repository directly from a hook?**
A: No. Hook → Use Case → Repository

**Q: What if I need different validation for different UIs?**
A: Business validation in use case, UI validation in component

**Q: How do I test without Firebase?**
A: Mock the repository interface

**Q: Can I use Firebase Authentication directly?**
A: No. Create AuthRepository interface first

---

**Remember:** Architecture exists to make code easier to understand, test, and change. Follow these patterns and your future self will thank you!
