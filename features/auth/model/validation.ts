import { z } from 'zod';

export const MIN_PASSWORD_LENGTH = 12;

const email = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, 'Enter your email address.')
  .max(254, 'Use at most 254 characters.')
  .pipe(z.email('Enter a valid email address.'));

const password = z.string().min(1, 'Enter your password.').max(128, 'Use at most 128 characters.');

export const loginSchema = z.object({ email, password, remember: z.literal('on').optional() });

export const registerSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, 'Enter at least 2 characters.')
      .max(120, 'Use at most 120 characters.'),
    email,
    password: password.min(MIN_PASSWORD_LENGTH, `Use at least ${MIN_PASSWORD_LENGTH} characters.`),
    confirmPassword: z.string().min(1, 'Confirm your password.'),
  })
  .refine(({ password, confirmPassword }) => password === confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords must match.',
  });
