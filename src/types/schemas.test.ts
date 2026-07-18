import { describe, it, expect } from 'vitest';

import { EFeedbackCategory } from './feedback';
import {
  authSchema,
  commentSchema,
  feedbackSchema,
  registerSchema,
} from './schemas';

describe('Validation Schemas', () => {
  describe('feedbackSchema', () => {
    it('should validate correct feedback data', () => {
      const validData = {
        title: 'Test Feedback',
        category: EFeedbackCategory.FEATURE,
        detail: 'This is a valid feedback description with enough characters',
      };

      const result = feedbackSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it('should reject feedback with short title', () => {
      const invalidData = {
        title: 'AB',
        category: EFeedbackCategory.FEATURE,
        detail: 'Valid description',
      };

      const result = feedbackSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toContain('mínimo 3 caracteres');
      }
    });

    it('should reject feedback with short detail', () => {
      const invalidData = {
        title: 'Valid Title',
        category: EFeedbackCategory.FEATURE,
        detail: 'Short',
      };

      const result = feedbackSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });
  });

  describe('authSchema', () => {
    it('should validate correct auth data', () => {
      const validData = {
        email: 'test@example.com',
        password: 'password123',
      };

      const result = authSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it('should reject invalid email', () => {
      const invalidData = {
        email: 'invalid-email',
        password: 'password123',
      };

      const result = authSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toContain('Email inválido');
      }
    });

    it('should reject short password', () => {
      const invalidData = {
        email: 'test@example.com',
        password: '12345',
      };

      const result = authSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });
  });

  describe('registerSchema', () => {
    it('should validate matching passwords', () => {
      const validData = {
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123',
      };

      const result = registerSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it('should reject non-matching passwords', () => {
      const invalidData = {
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'different123',
      };

      const result = registerSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toContain('não coincidem');
      }
    });
  });

  describe('commentSchema', () => {
    it('should validate correct comment', () => {
      const validData = {
        content: 'This is a valid comment',
      };

      const result = commentSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it('should reject empty comment', () => {
      const invalidData = {
        content: '',
      };

      const result = commentSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it('should reject comment exceeding 250 characters', () => {
      const invalidData = {
        content: 'a'.repeat(251),
      };

      const result = commentSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });
  });
});
