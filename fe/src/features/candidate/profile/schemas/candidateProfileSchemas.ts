import { z } from "zod";

// Regex đơn giản cho SĐT VN: bắt đầu 0 hoặc +84, theo sau 9 số
const VN_PHONE_REGEX = /^(0|\+84)\d{9}$/;

/**
 * Field URL optional nhưng nếu người dùng có nhập thì phải là URL hợp lệ —
 * dùng `.or(z.literal(''))` để cho phép để trống mà không bị coi là lỗi "invalid url".
 */
const optionalUrl = (label: string) =>
  z
    .string()
    .trim()
    .url({ message: `${label} phải là một URL hợp lệ` })
    .or(z.literal(""));

export const personalInfoSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Họ tên phải có ít nhất 2 ký tự")
    .max(100, "Họ tên tối đa 100 ký tự"),
  phone: z
    .string()
    .trim()
    .regex(VN_PHONE_REGEX, "Số điện thoại không hợp lệ (VD: 0912345678)")
    .or(z.literal("")),
  location: z
    .string()
    .trim()
    .max(120, "Địa điểm tối đa 120 ký tự")
    .or(z.literal("")),
  headline: z
    .string()
    .trim()
    .max(120, "Headline tối đa 120 ký tự")
    .or(z.literal("")),
  bio: z
    .string()
    .trim()
    .max(500, "Giới thiệu bản thân tối đa 500 ký tự")
    .or(z.literal("")),
  linkedinUrl: optionalUrl("LinkedIn"),
  githubUrl: optionalUrl("GitHub"),
  portfolioUrl: optionalUrl("Portfolio"),
});

// Type nguồn duy nhất cho form values — suy ra từ schema, không định nghĩa tay lần 2
export type PersonalInfoFormValues = z.infer<typeof personalInfoSchema>;
