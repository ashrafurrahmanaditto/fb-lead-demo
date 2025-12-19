import { z } from 'zod';

// Bangladesh phone number validation regex
// Accepts: +8801XXXXXXXXX, 8801XXXXXXXXX, 01XXXXXXXXX
const bdPhoneRegex = /^(?:\+88|88)?(01[3-9]\d{8})$/;

// Lead form validation schema
export const leadFormSchema = z.object({
    name: z
        .string()
        .min(2, 'Name must be at least 2 characters')
        .max(100, 'Name must be less than 100 characters'),
    phone: z
        .string()
        .regex(bdPhoneRegex, 'Please enter a valid Bangladesh phone number (e.g., 01712345678)'),
    status: z.enum(['new', 'contacted', 'converted', 'lost']),
    source: z.enum(['facebook_form', 'messenger', 'whatsapp', 'manual']),
    sale_amount: z
        .number()
        .min(0, 'Sale amount cannot be negative')
        .optional()
        .nullable(),
    notes: z
        .string()
        .max(1000, 'Notes must be less than 1000 characters')
        .optional()
        .nullable(),
});

export type LeadFormSchema = z.infer<typeof leadFormSchema>;

// Login form schema
export const loginFormSchema = z.object({
    email: z.string().email('Please enter a valid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
});

export type LoginFormSchema = z.infer<typeof loginFormSchema>;

// Profile update schema
export const profileFormSchema = z.object({
    full_name: z
        .string()
        .min(2, 'Name must be at least 2 characters')
        .max(100, 'Name must be less than 100 characters'),
});

export type ProfileFormSchema = z.infer<typeof profileFormSchema>;

// Normalize phone number to standard format
export function normalizePhoneNumber(phone: string): string {
    // Remove all non-digit characters
    const digits = phone.replace(/\D/g, '');

    // If starts with 88, remove it
    if (digits.startsWith('88')) {
        return digits.slice(2);
    }

    return digits;
}
