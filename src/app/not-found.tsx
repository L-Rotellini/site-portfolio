import Link from "next/link";
import { Page } from "@/components/page";

export const metadata = {
  title: { absolute: "Page introuvable · Louis Rotellini" },
  description: "Cette page n'existe pas sur louisrotellini.fr.",
};

export default function NotFound() {
  return (
    <Page
      nav={[
        ["Accueil", "/"],
        ["Contact", "#contact"],
      ]}
      contact={<h2>Vous cherchiez quelque chose&nbsp;? Écrivez‑moi.</h2>}
      links={[["Mentions légales et confidentialité", "/mentions-legales"]]}
    >
      <div className="hero">
        <h1>Page introuvable.</h1>
        <div className="me">
          <p>Cette page n&apos;existe pas, ou plus.</p>
          <Link className="btn" href="/">
            Retour à l&apos;accueil
          </Link>
        </div>
      </div>
    </Page>
  );
}
