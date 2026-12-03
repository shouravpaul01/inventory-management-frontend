import z from "zod";

export const loginSchema = z.object({
  identifier: z
    .string()
    .min(1, "Email, Username, or Employee ID is required"),

  password: z
    .string()
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters"),
});

export const otpSchema = z.object({
  otp: z.string().length(6, "OTP must be 6 digits"),
});

export const resetPasswordSchema = z
  .object({
    password: z.string().nonempty("Password is required").min(6, "Password must be at least 6 characters"),
    confirm: z.string().nonempty("Confirm password is required"),
  })
  .refine((data) => data.password === data.confirm, {
    message: "Passwords do not match",
    path: ["confirm"],
  });

export const updateProfileSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, "First name is required")
    .max(80, "First name is too long"),
  lastName: z
    .string()
    .trim()
    .max(80, "Last name is too long")
    .optional(),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number is too long")
    .optional(),
});

export const changePasswordSchema = z
  .object({
    oldPassword: z.string().min(1, "Current password is required"),
    newPassword: z
      .string()
      .min(6, "New password must be at least 6 characters"),
    confirmPassword: z.string().min(1, "Please confirm your new password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })
  .refine((data) => data.oldPassword !== data.newPassword, {
    message: "New password must be different from your current password",
    path: ["newPassword"],
  });

export type TUpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type TChangePasswordInput = z.infer<typeof changePasswordSchema>;
