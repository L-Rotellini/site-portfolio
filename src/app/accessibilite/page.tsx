import { Footer, Header } from "@/components/Chrome";
import { Card } from "@/components/media";
import { EMAIL, LINKEDIN_URL, mailto, pageMetadata } from "@/lib/site";
import { S } from "@/lib/source-values";

// Prototype : docs/refonte/prototype/Accessibilite.html
export const metadata = pageMetadata({
  path: "/accessibilite",
  title: "Accessibilité des sites marchands · Louis Rotellini",
  description:
    "Votre site marchand doit être accessible. Je corrige vos gabarits, au forfait. Vous avez déjà un audit ? Je le lis et je chiffre la correction, sans frais.",
});

// Libellés et prix : source.json (offers.accessibilite) ; le détail de chaque ligne reste ici.
const P = Object.fromEntries(S.offers.accessibilite.prices.map((p) => [p.id, p]));
const PRICES = [
  ["Lecture de votre audit existant", "Et chiffrage de la correction.", S.offers.accessibilite.reading],
  [P.audit.label, `${S.offers.accessibilite.audit_pages} pages, tunnel d'achat compris, rapport et projet de déclaration.`, P.audit.price],
  [P.component.label, "En-tête, pied de page, menu, bandeau.", P.component.price],
  [P.content.label, "Accueil, page de catégorie, fiche produit, page éditoriale.", P.content.price],
  [P.form.label, "Panier, livraison, paiement, connexion, compte, recherche.", P.form.price],
  [P.verification.label, "Les mêmes critères, rejoués sur les pages corrigées.", P.verification.price],
];

export default function Accessibilite() {
  return (
    <>
      <Header brandHref="/" brandLabel="Louis Rotellini, accueil">
        <a className="hide-s" href="#loi">
          Ce que dit la loi
        </a>
        <a className="hide-s" href="#offre">
          L&apos;offre
        </a>
        <a className="hide-s" href="#prix">
          Les prix
        </a>
        <a className="btn btn--s" href="#contact">
          Me contacter
        </a>
      </Header>

      <main id="contenu">
        <div className="hero">
          <div className="wrap hero__in">
            <div>
              <h1>Votre site marchand doit être accessible. Je corrige vos gabarits, au forfait.</h1>
              <p className="lede">
                Vous avez déjà un audit ? Je le lis et je chiffre la correction, sans frais. Vous n&apos;en avez pas ?
                Je commence par l&apos;audit.
              </p>
            </div>
            <Card role={`${S.person.roles.home}, à ${S.person.city}`} cta="Envoyer mon audit" />
          </div>
        </div>

        <div className="strip">
          <div className="wrap strip__in">
            <span>Prix fixes, annoncés avant de commencer</span>
            <span>Shopify, WordPress, Magento</span>
            <span>{S.offers.accessibilite.standard}</span>
          </div>
        </div>

        <section id="loi" aria-labelledby="t-loi">
          <div className="wrap">
            <h2 id="t-loi">Ce que dit la loi.</h2>
            <p className="intro">L&apos;obligation est en vigueur.</p>
            <ul className="rows">
              <li className="row">
                <h3>L&apos;obligation</h3>
                <div>
                  <p>
                    Depuis le {S.legal_facts.eaa.since}, l&apos;European Accessibility Act impose aux services de commerce
                    en ligne vers des consommateurs d&apos;être accessibles. Le texte français en dispense les
                    microentreprises : {S.legal_facts.eaa.micro_staff} et {S.legal_facts.eaa.micro_turnover}.
                  </p>
                </div>
              </li>
            </ul>
            <p className="note">
              Sources : {S.legal_facts.eaa.sources}.
            </p>
          </div>
        </section>

        <section className="how" id="offre" aria-labelledby="t-offre">
          <div className="wrap">
            <h2 id="t-offre">Deux façons de commencer.</h2>
            <ol className="steps">
              <li>
                <h3>Vous avez déjà un audit</h3>
                <p>
                  Vous me l&apos;envoyez. Je le lis, je vous dis ce qui se corrige dans vos gabarits et pour combien.
                  Cette lecture est offerte.
                </p>
              </li>
              <li>
                <h3>Vous n&apos;avez pas d&apos;audit</h3>
                <p>
                  J&apos;audite un échantillon de {S.offers.accessibilite.audit_pages} pages, tunnel d&apos;achat compris, selon la méthode du RGAA. Vous
                  recevez un rapport et un projet de déclaration d&apos;accessibilité.
                </p>
              </li>
              <li>
                <h3>Ensuite, je corrige</h3>
                <p>
                  Gabarit par gabarit, dans votre thème ou votre CMS. Une vérification après correction clôt le
                  travail.
                </p>
              </li>
            </ol>
          </div>
        </section>

        <section id="prix" aria-labelledby="t-prix">
          <div className="wrap">
            <h2 id="t-prix">Les prix, {S.offers.accessibilite.tax}.</h2>
            <p className="intro">Un prix par livrable. Pas de jours comptés.</p>
            <ul className="rows">
              {PRICES.map(([title, detail, price]) => (
                <li key={title} className="row row--price">
                  <div>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </div>
                  <span className="price">{price}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="alt" aria-labelledby="t-franc">
          <div className="wrap">
            <h2 id="t-franc" className="h2gap">
              Ce que je promets, et ce que je ne promets pas.
            </h2>
            <ul className="rows">
              <li className="row">
                <h3>Je promets</h3>
                <div>
                  <p>
                    Des gabarits corrigés dans votre code, critère par critère, et la liste de ce qui a changé. Un
                    interlocuteur unique, qui connaît le front-end des sites marchands.
                  </p>
                </div>
              </li>
              <li className="row">
                <h3>Je ne promets pas</h3>
                <div>
                  <p>
                    Une conformité totale ni une certification : personne ne peut les garantir honnêtement. Je
                    n&apos;installe pas de widget : un site ne devient pas conforme sans correction du code.
                  </p>
                </div>
              </li>
              <li className="row">
                <h3>D&apos;où je parle</h3>
                <div>
                  <p>
                    Je développe pour {S.clients.damart.name} depuis {S.clients.damart.since_year} et j&apos;intègre les landing
                    pages de {S.clients.decathlon.name} depuis {S.clients.decathlon.since_year}. Les gabarits, les formulaires et les composants sont mon quotidien.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="t-contact">
          <div className="wrap">
            <h2 id="t-contact">Envoyez-moi votre audit, ou l&apos;adresse de votre site.</h2>
            <p>Je vous réponds avec ce qui se corrige et pour combien.</p>
            <a className="bigmail" href={mailto("Accessibilité de notre site marchand")}>
              {EMAIL}
            </a>
            <p className="contact__alt">
              Ou sur <a href={LINKEDIN_URL}>LinkedIn</a>.
            </p>
          </div>
        </section>
      </main>

      <Footer
        links={[
          { href: "/", label: "Accueil" },
          { href: "/mentions-legales", label: "Mentions légales et confidentialité" },
        ]}
      />
    </>
  );
}
