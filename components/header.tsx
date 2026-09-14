"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { navigation } from "@/content/site";

export function Header() {
  const [active, setActive] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const marker = window.innerHeight * 0.3;
      let current = "";
      for (const { id } of navigation) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= marker)
          current = id;
      }
      if (
        document.getElementById("contact") &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 8
      )
        current = "contact";
      setActive(current);
      frame = 0;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
    };
  }, [pathname]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link
          className="brand"
          href="/#home"
          aria-label="Ahmet Nishefci, back to top"
        >
          <span className="monogram" aria-hidden="true">
            an<span>.</span>
          </span>
          <span>Ahmet Nishefci</span>
        </Link>
        <nav aria-label="Main navigation">
          <ul className="nav-links">
            {navigation.map(({ id, label }) => (
              <li key={id}>
                <Link
                  href={`/#${id}`}
                  aria-current={active === id ? "location" : undefined}
                >
                  {label}
                  {id === "contact" && (
                    <ArrowUpRight size={14} aria-hidden="true" />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
