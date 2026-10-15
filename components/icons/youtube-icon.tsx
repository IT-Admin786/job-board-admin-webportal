import * as React from "react";

import { YOUTUBE_BRAND_COLORS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const ICON_SIZE_PX = 16;

export type YoutubeIconProps = React.SVGProps<SVGSVGElement>;

export function YoutubeIcon({ className, ...props }: YoutubeIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={ICON_SIZE_PX}
      height={ICON_SIZE_PX}
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={cn("shrink-0", className)}
      {...props}
    >
      <rect
        x="0"
        y="2"
        width="16"
        height="11"
        rx="3"
        fill={YOUTUBE_BRAND_COLORS.RED}
      />
      <path fill={YOUTUBE_BRAND_COLORS.WHITE} d="M6 5v5l4.5-2.5z" />
    </svg>
  );
}
