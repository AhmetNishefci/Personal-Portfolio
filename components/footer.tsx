import { ArrowUp } from "lucide-react";
import Link from "next/link";
export function Footer() {
  return (
    <footer className="container footer">
      <Link className="footer-brand" href="/#home">
        Ahmet Nishefci<span>Full-Stack & AI Engineer</span>
      </Link>
      <p>© {new Date().getFullYear()} Ahmet Nishefci</p>
      <Link className="text-link" href="/#home">
        Back to top <ArrowUp size={15} aria-hidden="true" />
      </Link>
    </footer>
  );
}
