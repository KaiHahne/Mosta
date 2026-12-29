import {
  BookOpen,
  Calculator,
  CalendarDays,
  GraduationCap,
  Landmark,
  Route,
  Settings,
  WifiOff,
  PenLine,
  type LucideIcon,
} from "lucide-react";

import type { TranslationKey } from "@/lib/i18n";

export interface NavigationItem {
  href: string;
  labelKey: TranslationKey;
  icon: LucideIcon;
}

/** Shared route configuration keeps sidebar and bottom navigation in sync. */
export const navigationItems: NavigationItem[] = [
  { href: "/", labelKey: "nav.learn", icon: BookOpen },
  { href: "/kalender", labelKey: "nav.exams", icon: CalendarDays },
  { href: "/wegweiser", labelKey: "nav.guide", icon: Route },
  { href: "/einstellungen", labelKey: "nav.settings", icon: Settings },
];

export interface ModuleLink {
  href: string;
  labelKey: TranslationKey;
  descriptionKey: TranslationKey;
  icon: LucideIcon;
}

/**
 * Secondary module routes (offline, nursing prep, LiD, foreword, budget).
 * They live in the sidebar and on the learning dashboard, not in the
 * four-slot bottom navigation.
 */
export const moduleLinks: ModuleLink[] = [
  {
    href: "/offline",
    labelKey: "nav.offline",
    descriptionKey: "modules.offline.desc",
    icon: WifiOff,
  },
  {
    href: "/ausbildung",
    labelKey: "nav.ausbildung",
    descriptionKey: "modules.ausbildung.desc",
    icon: GraduationCap,
  },
  {
    href: "/leben-in-deutschland",
    labelKey: "nav.lid",
    descriptionKey: "modules.lid.desc",
    icon: Landmark,
  },
  {
    href: "/vorwort",
    labelKey: "nav.vorwort",
    descriptionKey: "modules.vorwort.desc",
    icon: PenLine,
  },
  {
    href: "/haushalt",
    labelKey: "nav.haushalt",
    descriptionKey: "modules.haushalt.desc",
    icon: Calculator,
  },
];

export function isNavigationActive(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}
