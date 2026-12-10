import type { ComponentProps } from "react";
import type { IconType } from "react-icons";
import {
  LuArrowLeft,
  LuArrowRight,
  LuArrowUpRight,
  LuBell,
  LuCheck,
  LuChevronDown,
  LuEllipsis,
  LuFocus,
  LuHistory,
  LuHouse,
  LuImage,
  LuLayers,
  LuLeaf,
  LuLayoutGrid,
  LuLogOut,
  LuMenu,
  LuMinus,
  LuMoon,
  LuPlus,
  LuScanLine,
  LuSearch,
  LuSettings,
  LuSettings2,
  LuShield,
  LuSparkles,
  LuSun,
  LuTrash2,
  LuUpload,
  LuX,
} from "react-icons/lu";

export type IconName =
  | "leaf"
  | "home"
  | "scan"
  | "history"
  | "grid"
  | "image"
  | "settings"
  | "logout"
  | "search"
  | "bell"
  | "gear"
  | "chevron"
  | "arrowUpRight"
  | "arrowRight"
  | "arrowLeft"
  | "upload"
  | "close"
  | "trash"
  | "check"
  | "minus"
  | "more"
  | "plus"
  | "sun"
  | "moon"
  | "focus"
  | "layers"
  | "shield"
  | "menu"
  | "sparkle";

const icons: Record<IconName, IconType> = {
  leaf: LuLeaf,
  home: LuHouse,
  scan: LuScanLine,
  history: LuHistory,
  grid: LuLayoutGrid,
  image: LuImage,
  settings: LuSettings,
  logout: LuLogOut,
  search: LuSearch,
  bell: LuBell,
  gear: LuSettings2,
  chevron: LuChevronDown,
  arrowUpRight: LuArrowUpRight,
  arrowRight: LuArrowRight,
  arrowLeft: LuArrowLeft,
  upload: LuUpload,
  close: LuX,
  trash: LuTrash2,
  check: LuCheck,
  minus: LuMinus,
  more: LuEllipsis,
  plus: LuPlus,
  sun: LuSun,
  moon: LuMoon,
  focus: LuFocus,
  layers: LuLayers,
  shield: LuShield,
  menu: LuMenu,
  sparkle: LuSparkles,
};

type IconProps = Omit<ComponentProps<IconType>, "size"> & {
  name: IconName;
  size?: number | string;
  strokeWidth?: number | string;
};

export function Icon({ name, size = 20, strokeWidth = 2, ...props }: IconProps) {
  const Glyph = icons[name];
  return <Glyph size={size} strokeWidth={strokeWidth} aria-hidden="true" {...props} />;
}
