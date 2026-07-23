import { z } from "zod";

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Vui lòng nhập mật khẩu hiện tại"),
    newPassword: z
      .string()
      .min(8, "Mật khẩu mới phải có ít nhất 8 ký tự")
      .regex(/[A-Z]/, "Mật khẩu mới cần ít nhất 1 chữ hoa")
      .regex(/[0-9]/, "Mật khẩu mới cần ít nhất 1 chữ số"),
    confirmPassword: z.string().min(1, "Vui lòng xác nhận mật khẩu mới"),
  })
  .refine((values) => values.newPassword === values.confirmPassword, {
    message: "Mật khẩu xác nhận không khớp",
    path: ["confirmPassword"],
  })
  .refine((values) => values.newPassword !== values.currentPassword, {
    message: "Mật khẩu mới phải khác mật khẩu hiện tại",
    path: ["newPassword"],
  });

export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>;

export const displayNameSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(2, "Tên hiển thị phải có ít nhất 2 ký tự")
    .max(120, "Tên hiển thị tối đa 120 ký tự"),
});

export type DisplayNameFormValues = z.infer<typeof displayNameSchema>;
