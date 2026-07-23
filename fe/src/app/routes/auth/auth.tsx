import { ROUTES } from "@/config/routes";
import {
  AuthSplitLayout,
  LoginForm,
  RegisterForm,
  type AuthMode,
} from "@/features/auth";
import { useLocation } from "react-router-dom";

const modeCopy: Record<AuthMode, { title: string; subtitle: string }> = {
  login: {
    title: "Đăng nhập",
    subtitle:
      "Quay lại JobSync để theo dõi hồ sơ, gợi ý việc làm và tiến độ ứng tuyển của bạn.",
  },
  register: {
    title: "Tạo tài khoản",
    subtitle:
      "Bắt đầu với JobSync để quản lý hồ sơ, tin tuyển dụng và kết nối phù hợp hơn.",
  },
};

function AuthRoute() {
  const { pathname } = useLocation();
  const mode: AuthMode = pathname === ROUTES.REGISTER ? "register" : "login";
  const copy = modeCopy[mode];

  return (
    <AuthSplitLayout mode={mode} title={copy.title} subtitle={copy.subtitle}>
      {mode === "login" ? <LoginForm /> : <RegisterForm />}
    </AuthSplitLayout>
  );
}

export default AuthRoute;
