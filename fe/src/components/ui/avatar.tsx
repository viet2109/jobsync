import { cn } from "@/utils/cn";

interface AvatarProps {
  name: string;
  src?: string | null;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<AvatarProps["size"]>, string> = {
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-20 text-lg",
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(-2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

/**
 * Atom dùng chung — cùng 1 cặp gradient OKLCH thương hiệu cho fallback
 * initials ở mọi nơi hiển thị avatar (topbar, ProfileHeader, AvatarUploader
 * placeholder), tránh lặp lại chuỗi oklch(...) rải rác từng file.
 */
export function Avatar({ name, src, size = "md", className }: AvatarProps) {
  const initials = getInitials(name);

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden rounded-full font-semibold text-white",
        SIZE_CLASSES[size],
        !src &&
          "bg-[linear-gradient(135deg,oklch(0.590_0.195_235),oklch(0.680_0.170_162))]",
        className,
      )}
    >
      {src ? (
        <img
          src={src}
          alt={`Ảnh đại diện của ${name}`}
          className="size-full object-cover"
        />
      ) : (
        initials || <span aria-hidden="true">?</span>
      )}
    </div>
  );
}