"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    let pg = document.getElementById("pg");
    if (!pg) {
      pg = document.createElement("div");
      pg.id = "pg";
      document.body.appendChild(pg);
    }
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      pg.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + "%";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    let io;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              const t = e.target;
              t.classList.add("in");
              io.unobserve(t);
              setTimeout(() => t.style.setProperty("--d", "0s"), 1400);
            }
          });
        },
        { threshold: 0.12 }
      );
      document
        .querySelectorAll(".card,.fi,.tile,.cc,.form,h2,.eyebrow,.lead,.win,.pc,details,.fcol")
        .forEach((el) => {
          const s = Array.prototype.indexOf.call(el.parentNode.children, el);
          el.style.setProperty("--d", Math.min(s, 5) * 0.08 + "s");
          el.classList.add("rv");
          io.observe(el);
        });
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (io) io.disconnect();
    };
  }, [pathname]);

  return null;
}
