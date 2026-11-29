"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { NAV_ITEMS, ROUTES } from "@/shared/constants/routes";
import { cn } from "@/shared/lib/cn";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="bg-white">
      <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between px-4 min-[1648px]:px-0 sm:h-20 sm:px-6 lg:justify-start">
        <Link
          href={ROUTES.search}
          className="shrink-0 rounded text-lg leading-8 font-bold text-text-primary focus-ring sm:text-title1"
        >
          CERTICOS BOOKS
        </Link>

        <nav aria-label="주요 메뉴" className="lg:ml-[clamp(3rem,20.8vw,25rem)]">
          <ul className="flex items-center gap-4 min-[380px]:gap-5 sm:gap-14">
            {NAV_ITEMS.map(({ href, label }) => {
              const isActive = pathname === href;

              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative block rounded-sm text-caption text-text-primary focus-ring sm:text-body1",
                      "after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-200",
                      "hover:after:scale-x-100",
                      isActive && "after:scale-x-100",
                    )}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
