import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="container not-found">
      <p className="eyebrow">404 / Page not found</p>
      <h1>This page isn’t here.</h1>
      <p>The link may have changed. You can find my work on the homepage.</p>
      <Link href="/" className="button button-primary">
        <ArrowLeft size={16} aria-hidden="true" />
        Back to my portfolio
      </Link>
    </main>
  );
}
