/**
 * Infrastructure Layer - Repository Instances
 *
 * This file provides singleton instances of repository implementations.
 * It's the only place where we instantiate concrete infrastructure classes.
 */

import { FirebaseAuthRepository } from './FirebaseAuthRepository';
import { FirebaseCommentRepository } from './FirebaseCommentRepository';
import { FirebaseFeedbackRepository } from './FirebaseFeedbackRepository';

/**
 * Singleton instance of Firebase Feedback Repository
 * This instance is reused throughout the application
 */
export const feedbackRepository = new FirebaseFeedbackRepository();

/**
 * Singleton instance of Firebase Comment Repository
 */
export const commentRepository = new FirebaseCommentRepository();

/**
 * Singleton instance of Firebase Auth Repository
 */
export const authRepository = new FirebaseAuthRepository();
