import type { User } from "../../types/auth.types";

/** User mock kèm password nội bộ — không bao giờ trả password ra ngoài API. */
export interface MockUser extends User {
  password: string;
  emailVerified: boolean;
}

/** Seed users cho auth mock — colocated trong feature auth. */
export const mockUsers: MockUser[] = [
  {
    id: "1",
    email: "candidate1@jobsync.com",
    fullName: "Nguyen Van A",
    phone: "0901234567",
    role: "CANDIDATE",
    avatarUrl: "https://i.pravatar.cc/150?img=1",
    createdAt: new Date().toISOString(),
    password: "Password1!",
    emailVerified: true,
  },
  {
    id: "2",
    email: "admin1@jobsync.com",
    fullName: "Tran Thi B",
    phone: null,
    role: "ADMIN",
    avatarUrl: "https://i.pravatar.cc/150?img=2",
    createdAt: new Date().toISOString(),
    password: "Password1!",
    emailVerified: true,
  },
  {
    id: "3",
    email: "recruiter1@jobsync.com",
    fullName: "Le Van C",
    phone: "0912345678",
    role: "RECRUITER",
    avatarUrl: "https://i.pravatar.cc/150?img=3",
    createdAt: new Date().toISOString(),
    password: "Password1!",
    emailVerified: true,
  },
];

/** Token giả lập cho reset-password / verify-email. */
export const mockResetTokens = new Map<string, string>();
export const mockVerifyTokens = new Map<string, string>();

export function toPublicUser(user: MockUser): User {
  return {
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    phone: user.phone,
    role: user.role,
    avatarUrl: user.avatarUrl,
    createdAt: user.createdAt,
  };
}

export function findMockUserByEmail(email: string): MockUser | undefined {
  return mockUsers.find(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase(),
  );
}
