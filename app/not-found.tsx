import type { Metadata } from "next";
import Link from "next/link";
import { Cz } from "@/components/Cz";
import { ThemeToggle } from "@/components/ThemeToggle";

export const metadata: Metadata = {
  title: "Stránka nenalezena",
  description: "Tahle adresa na webu Výzvy ekonomů neexistuje.",
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <Cz>
      <header className="page-header">
        <div className="page-header__row">
          <h1>Stránka nenalezena</h1>
          <ThemeToggle />
        </div>
      </header>

      <p className="not-found__eyebrow">Chyba 404</p>
      <p className="not-found__lead">
        Tahle adresa na webu Výzvy ekonomů neexistuje.
      </p>
      <div className="not-found__actions">
        <Link href="/" className="ds-btn">
          Zpět na výzvu
        </Link>
      </div>
    </Cz>
  );
}
