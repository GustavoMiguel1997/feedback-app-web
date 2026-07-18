import { z } from 'zod';

import { FeedbackCategory, FeedbackStatus } from '@/domain/models/Feedback';

export const feedbackSchema = z.object({
  title: z
    .string()
    .min(3, 'O título deve ter no mínimo 3 caracteres')
    .max(100, 'O título deve ter no máximo 100 caracteres'),
  category: z.enum(FeedbackCategory, {
    message: 'Selecione uma categoria válida',
  }),
  detail: z
    .string()
    .min(10, 'A descrição deve ter no mínimo 10 caracteres')
    .max(500, 'A descrição deve ter no máximo 500 caracteres'),
  status: z.enum(FeedbackStatus).optional(),
});

export const authSchema = z.object({
  email: z.email('Email inválido'),
  password: z
    .string()
    .min(6, 'A senha deve ter pelo menos 6 caracteres')
    .max(100, 'A senha deve ter no máximo 100 caracteres'),
});

export const registerSchema = authSchema
  .extend({
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'As senhas não coincidem',
    path: ['confirmPassword'],
  });

export const commentSchema = z.object({
  content: z
    .string()
    .min(1, 'O comentário não pode estar vazio')
    .max(250, 'O comentário deve ter no máximo 250 caracteres'),
});

export type FeedbackFormData = z.infer<typeof feedbackSchema>;
export type AuthFormData = z.infer<typeof authSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type CommentFormData = z.infer<typeof commentSchema>;
