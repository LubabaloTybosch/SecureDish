import React from "react";
import { ActiveView, UserPlan } from "../types";
import {
  Landmark,
  BarChart3,
  GraduationCap,
  Library,
  MessageSquarePlus,
  Lock,
} from "lucide-react";

interface BottomNavProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  userPlan: UserPlan;
}

export default function BottomNav({
  activeView,
  setActiveView,
  userPlan,
}: BottomNavProps) {
  const navItems: ReadonlyArray<{
    view: ActiveView;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    proOnly: boolean;
  }> = [
    { view: "landing", label: "Home", icon: Landmark, proOnly: false },
    { view: "dashboard", label: "Dashboard", icon: BarChart3, proOnly: false },
    { view: "courses", label: "Courses", icon: GraduationCap, proOnly: false },
    { view: "resources", label: "Resources", icon: Library, proOnly: false },
    { view: "chat", label: "AI Advisor", icon: MessageSquarePlus, proOnly: true },
  ];

  return (
    <nav
      id="mobile-bottom-nav"
      aria-label="Primary mobile and tablet navigation"
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden border-t border-sand-dark bg-sand/95 backdrop-blur-md shadow-[0_-4px_20px_-6px_rgba(30,37,34,0.08)] pb-[env(safe-area-inset-bottom)]"
    >
      <div className="mx-auto grid h-16 max-w-2xl grid-cols-5 items-stretch px-1 sm:px-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.view;
          const isLockedForFree = item.proOnly && userPlan === "free";

          return (
            <button
              key={item.view}
              id={`nav-bottom-${item.view}`}
              type="button"
              onClick={() => setActiveView(item.view)}
              aria-current={isActive ? "page" : undefined}
              aria-label={isLockedForFree ? `${item.label} (Pro plan required)` : item.label}
              className={`relative flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-1 px-1 py-1.5 transition-colors active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-inset ${
                isActive
                  ? "text-sage"
                  : "text-charcoal-light hover:text-charcoal"
              }`}
            >
              {/* Active top indicator line */}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-3 right-3 h-0.5 rounded-full bg-sage"
                />
              )}

              <span className="relative flex items-center justify-center">
                <Icon
                  className={`h-5 w-5 transition-transform duration-150 ${
                    isActive ? "stroke-[2.25] scale-105" : "stroke-[1.75]"
                  }`}
                />
                {isLockedForFree && (
                  <Lock
                    aria-hidden="true"
                    className="absolute -right-2 -top-1.5 h-3 w-3 text-amber-600 bg-sand rounded-full"
                  />
                )}
              </span>

              <span
                className={`text-[11px] leading-none whitespace-nowrap truncate max-w-full tracking-tight ${
                  isActive ? "font-bold" : "font-medium"
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
