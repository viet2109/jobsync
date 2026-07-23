import LogoDark from "@/assets/logos/logo-dark.svg";
import LogoGray from "@/assets/logos/logo-grayscale.svg";
import LogoMark from "@/assets/logos/logo-mark.svg";
import LogoMonoDark from "@/assets/logos/logo-monochrome-dark.svg";
import LogoMonoLight from "@/assets/logos/logo-monochrome-light.svg";
import LogoPrimary from "@/assets/logos/logo-primary.svg";
import { cn } from "@/utils/cn";
import type { ImgHTMLAttributes } from "react";

/**
 * Logo variants map 1:1 với file trong /public.
 * - mark / mark-minimal: chỉ icon (logo-mark)
 * - full / horizontal: logo đầy đủ trên nền sáng (logo-primary)
 * - full-dark: logo đầy đủ trên nền tối (logo-dark)
 * - mono-white: monochrome trắng (nền tối)
 * - mono-dark: monochrome đậm (nền sáng)
 * - grayscale: bản xám
 */
export type LogoVariant =
  | "mark"
  | "mark-minimal"
  | "full"
  | "full-dark"
  | "horizontal"
  | "mono-white"
  | "mono-dark"
  | "grayscale";

export interface LogoProps extends Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "src" | "alt" | "srcSet"
> {
  variant?: LogoVariant;
  /**
   * Giữ API cũ — logo full/horizontal đã có wordmark sẵn trong asset.
   * Prop không ảnh hưởng src; chỉ để tương thích call site hiện tại.
   */
  showTagline?: boolean;
  /**
   * Với full/horizontal: tự đổi sang logo-dark khi theme dark (class `.dark`).
   * Mặc định bật để header/footer đúng màu chữ trên nền tối.
   */
  adaptive?: boolean;
}

const LOGO_SRC: Record<LogoVariant, string> = {
  mark: LogoMark,
  "mark-minimal": LogoMark,
  full: LogoPrimary,
  "full-dark": LogoDark,
  horizontal: LogoPrimary,
  "mono-white": LogoMonoLight,
  "mono-dark": LogoMonoDark,
  grayscale: LogoGray,
};

const LOGO_ALT = "JobSync";

function isAdaptiveVariant(variant: LogoVariant): boolean {
  return variant === "full" || variant === "horizontal";
}

export function Logo({
  variant = "horizontal",
  showTagline = false,
  adaptive,
  className,
  ...props
}: LogoProps) {
  // showTagline giữ API tương thích; wordmark đã nằm trong asset SVG.
  void showTagline;

  const shouldAdapt = adaptive ?? isAdaptiveVariant(variant);
  const src = LOGO_SRC[variant];

  if (shouldAdapt && isAdaptiveVariant(variant)) {
    return (
      <span className={cn("inline-flex items-center", className)}>
        <img
          src={LOGO_SRC.horizontal}
          alt={LOGO_ALT}
          decoding="async"
          className="h-full w-auto dark:hidden"
          {...props}
        />
        <img
          src={LOGO_SRC["full-dark"]}
          alt={LOGO_ALT}
          decoding="async"
          className="hidden h-full w-auto dark:block"
          {...props}
        />
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={LOGO_ALT}
      decoding="async"
      className={cn("h-auto w-auto", className)}
      {...props}
    />
  );
}

export default Logo;
