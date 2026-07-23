import { mockUsers } from "@/features/auth/api/mock/auth.seed";
import { useAuthStore } from "@/features/auth/store/authStore";
import { MockApiError } from "@/utils/mock";
import type { AccountProfile, NotificationPreferences } from "../../types";

const DEFAULT_NOTIFICATION_PREFS: NotificationPreferences = {
  emailOnNewMatch: true,
  emailOnApplicationUpdate: true,
  emailMarketing: false,
};

/** In-memory accounts keyed by user id — seed khớp auth.seed mockUsers. */
const mockAccounts = new Map<string, AccountProfile>([
  [
    "1",
    {
      id: "1",
      email: "candidate1@jobsync.com",
      role: "CANDIDATE",
      displayName: "Nguyen Van A",
      avatarUrl: "https://i.pravatar.cc/150?img=1",
      notificationPreferences: { ...DEFAULT_NOTIFICATION_PREFS },
    },
  ],
  [
    "2",
    {
      id: "2",
      email: "admin1@jobsync.com",
      role: "ADMIN",
      displayName: "Tran Thi B",
      avatarUrl: "https://i.pravatar.cc/150?img=2",
      notificationPreferences: {
        emailOnNewMatch: false,
        emailOnApplicationUpdate: true,
        emailMarketing: false,
      },
    },
  ],
  [
    "3",
    {
      id: "3",
      email: "recruiter1@jobsync.com",
      role: "RECRUITER",
      displayName: "Le Van C",
      avatarUrl: "https://i.pravatar.cc/150?img=3",
      notificationPreferences: {
        emailOnNewMatch: false,
        emailOnApplicationUpdate: true,
        emailMarketing: true,
      },
    },
  ],
]);

function cloneAccount(account: AccountProfile): AccountProfile {
  return {
    ...account,
    notificationPreferences: { ...account.notificationPreferences },
  };
}

function requireCurrentAccount(): AccountProfile {
  const user = useAuthStore.getState().user;
  if (!user) {
    throw new MockApiError(
      "UNAUTHORIZED",
      "Bạn cần đăng nhập để thực hiện thao tác này.",
    );
  }

  const account = mockAccounts.get(user.id);
  if (!account) {
    // Bootstrap account nếu user mới đăng ký mock mà chưa có profile
    const created: AccountProfile = {
      id: user.id,
      email: user.email,
      role: user.role,
      displayName: user.fullName,
      avatarUrl: user.avatarUrl,
      notificationPreferences: { ...DEFAULT_NOTIFICATION_PREFS },
    };
    mockAccounts.set(user.id, created);
    return cloneAccount(created);
  }

  return cloneAccount(account);
}

function saveAccount(account: AccountProfile): AccountProfile {
  mockAccounts.set(account.id, account);
  return cloneAccount(account);
}

export async function getMockAccount(): Promise<AccountProfile> {
  return requireCurrentAccount();
}

export async function updateMockDisplayName(
  displayName: string,
): Promise<AccountProfile> {
  const current = requireCurrentAccount();
  const updated = saveAccount({
    ...current,
    displayName,
  });

  // Đồng bộ fullName trên auth store + mockUsers
  const authUser = useAuthStore.getState().user;
  if (authUser && authUser.id === updated.id) {
    useAuthStore.getState().setUser({
      ...authUser,
      fullName: displayName,
    });
  }
  const seedUser = mockUsers.find((u) => u.id === updated.id);
  if (seedUser) {
    seedUser.fullName = displayName;
  }

  return updated;
}

export async function uploadMockAvatar(
  file: File,
): Promise<{ avatarUrl: string }> {
  const current = requireCurrentAccount();
  const avatarUrl = `https://i.pravatar.cc/150?u=${encodeURIComponent(file.name)}-${Date.now()}`;
  const updated = saveAccount({
    ...current,
    avatarUrl,
  });

  const authUser = useAuthStore.getState().user;
  if (authUser && authUser.id === updated.id) {
    useAuthStore.getState().setUser({
      ...authUser,
      avatarUrl,
    });
  }
  const seedUser = mockUsers.find((u) => u.id === updated.id);
  if (seedUser) {
    seedUser.avatarUrl = avatarUrl;
  }

  return { avatarUrl };
}

export async function changeMockPassword(payload: {
  currentPassword: string;
  newPassword: string;
}): Promise<void> {
  const current = requireCurrentAccount();
  const seedUser = mockUsers.find((u) => u.id === current.id);

  if (!seedUser || seedUser.password !== payload.currentPassword) {
    throw new MockApiError(
      "INVALID_PASSWORD",
      "Mật khẩu hiện tại không đúng, vui lòng thử lại.",
    );
  }

  if (payload.newPassword === payload.currentPassword) {
    throw new MockApiError(
      "BAD_REQUEST",
      "Mật khẩu mới phải khác mật khẩu hiện tại.",
    );
  }

  seedUser.password = payload.newPassword;
}

export async function updateMockNotificationPreferences(
  prefs: NotificationPreferences,
): Promise<NotificationPreferences> {
  const current = requireCurrentAccount();
  saveAccount({
    ...current,
    notificationPreferences: { ...prefs },
  });
  return { ...prefs };
}

export async function deleteMockAccount(): Promise<void> {
  const current = requireCurrentAccount();
  mockAccounts.delete(current.id);

  const idx = mockUsers.findIndex((u) => u.id === current.id);
  if (idx >= 0) {
    mockUsers.splice(idx, 1);
  }

  useAuthStore.getState().logout();
}
