import { useEffect } from "react";
import { applyThemeClass, useThemeStore } from "../stores/themeStore";

/**
 * Chỉ cần theo dõi matchMedia khi mode = "system" — nếu người dùng đã chọn
 * cứng "light"/"dark" thì đổi theme hệ điều hành không nên ảnh hưởng gì.
 * Không có listener này, user đổi theme OS lúc tab đang mở sẽ phải reload
 * trang mới thấy app cập nhật.
 */
export function useTheme() {
  const mode = useThemeStore((state) => state.mode);
  const setMode = useThemeStore((state) => state.setMode);

  useEffect(() => {
    if (mode !== "system") return;

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => applyThemeClass("system");

    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, [mode]);

  return { mode, setMode };
}