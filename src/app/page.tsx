import { headers } from "next/headers";
import Link from "next/link";
import { Hero, Page, Rows } from "@/components/page";
import { Frame, Products, Shown } from "@/components/work";
import { EMAIL, PERSON_ID, SITE_URL, WEBSITE_ID, LINKEDIN_URL, jsonLd, pageMetadata } from "@/lib/site";
import { S } from "@/lib/source-values";

export const metadata = pageMetadata({
  path: "/",
  title: "Louis Rotellini · développeur full-stack freelance à Lille",
  description:
    `Développeur full-stack freelance à ${S.person.city} : je développe vos pages, vos sites et vos applications web. Pour ${S.clients.damart.name} depuis ${S.clients.damart.since_year}, pour ${S.clients.decathlon.name} depuis ${S.clients.decathlon.since_year}.`,
});

const DK = S.clients.decathlon;
const DM = S.clients.damart;

// Page de profil : le métier, Lille et le portrait du premier écran, le courriel du contact.
const profileLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profil`,
      url: `${SITE_URL}/`,
      inLanguage: "fr",
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: { "@id": PERSON_ID },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Louis Rotellini",
      jobTitle: "Développeur full-stack freelance",
      url: `${SITE_URL}/`,
      email: `mailto:${EMAIL}`,
      image: `${SITE_URL}/louis-rotellini.jpg`,
      workLocation: {
        "@type": "Place",
        name: "Lille",
        address: { "@type": "PostalAddress", addressLocality: "Lille", addressCountry: "FR" },
      },
    },
  ],
};

export default async function Accueil() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <Page
      nav={[
        ["Projets", "#projets"],
        ["Produits", "#produits"],
        ["Contact", "#contact"],
      ]}
      contact={<h2>Un projet web&nbsp;? Écrivez‑moi en deux lignes.</h2>}
      links={[
        ["LinkedIn", LINKEDIN_URL],
        ["Projets IA et parcours", "/ia"],
        ["Mentions légales et confidentialité", "/mentions-legales"],
      ]}
    >
      <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: jsonLd(profileLd) }} />
      <Hero title="Je dessine et je code des sites, des pages et des applications web." cta="Parlez-moi de votre projet">
        Je suis Louis, développeur web freelance à {S.person.city}. Je travaille pour {DK.name}, pour {DM.name}, pour un
        restaurant du coin, et je publie mes propres produits.
      </Hero>

      <section className="show" id="projets" aria-labelledby="t-projets">
        <h2 id="t-projets" className="skip">
          Projets
        </h2>
        <div className="grid">
          <Shown
            size="full"
            name={DK.name}
            note="Visuels : mes maquettes"
            links={[
              ["Heures calmes", "https://www.decathlon.fr/lp/i/heures-calmes"],
              ["Location de vélo", "https://www.decathlon.fr/location-velo-lille_lp-W7DKMI"],
              ["Rappels produits", "https://www.decathlon.fr/lp/i/rappels-produits"],
            ]}
            kind="dk"
            media={
              <>
                <Frame name="decathlon-calmes" sizes="(max-width: 760px) 80vw, 46vw" priority />
                <Frame name="decathlon-calmes-telephone" sizes="(max-width: 760px) 40vw, 18vw" priority />
                <Frame name="decathlon-inflator-offert" sizes="(max-width: 760px) 1px, 34vw" />
              </>
            }
          >
            {DK.published.count} pages publiées en {DK.published.year}. Pour les récentes, je pars du brief, je maquette l&apos;ordinateur et le
            téléphone, puis je monte la page.
          </Shown>
          <Shown
            size="small"
            name={DM.name}
            links={[
              ["Belgique", "https://www.damart.be/fr_be"],
              ["Luxembourg", "https://www.damart.lu/"],
            ]}
            kind="dm"
            media={
              <>
                <Frame name="damart-fr" sizes="(max-width: 760px) 70vw, 30vw" />
                <Frame name="damart-nl-tel" sizes="(max-width: 760px) 34vw, 14vw" />
              </>
            }
          >
            La page d&apos;accueil de chaque campagne, que je monte pour {DM.markets} et en {DM.languages} depuis {DM.since_year}.
          </Shown>
          <Shown
            size="large"
            name="Quai 38"
            links={[["Ouvrir le site", "https://quai38-lille.fr/"]]}
            kind="one"
            media={
              <Frame name="quai38-accueil" sizes="(max-width: 760px) 84vw, 46vw" />
            }
          >
            Un restaurant de Lille. Le site garde son identité, et un menu de fête s&apos;affiche ou disparaît tout seul à
            la bonne date.
          </Shown>
          <Shown
            size="large"
            name="Les Petites Expériences"
            links={[["Ouvrir le site", "https://www.lespetitesexperiences.com"]]}
            kind="lpe"
            media={
              <Frame name="lpe" sizes="(max-width: 760px) 84vw, 46vw" />
            }
          >
            Des visites au Maroc. J&apos;entretiens ce site WordPress et son voisin, Les Petites Jambes : mises à jour,
            sauvegardes, évolutions.
          </Shown>
          <Shown
            size="small"
            name="DocTap"
            links={[["Ouvrir l'application", S.products.doctap.url]]}
            kind="tel"
            media={
              <>
                <Frame name="doctap-tel-1" sizes="(max-width: 760px) 40vw, 16vw" />
                <Frame name="doctap-tel-3" sizes="(max-width: 760px) 40vw, 16vw" />
              </>
            }
          >
            Mon application : des photos de documents deviennent un PDF prêt à imprimer. En phase pilote.
          </Shown>
        </div>
      </section>

      <Products title="Et mes propres produits, publiés sous la marque Antwork." />

      <Rows
        id="methode"
        title="Vous n’avez qu’un interlocuteur. Je comprends le besoin, je dessine, je code, je mets en ligne, et je réponds encore après."
        rows={[
          [
            "Au départ, votre intention",
            `Sans maquette, je prototype d'abord et je reviens avec des options. Chez ${DM.name}, un brief sur des tableaux de tailles est revenu en trois variantes.`,
          ],
          [
            "Vos outils",
            `${DK.cms}, ${DM.cms}, WordPress, Shopify, ou une application en Next.js, TypeScript et PostgreSQL quand il faut partir de zéro.`,
          ],
          [
            "L’IA, quand elle sert",
            <p key="ia">
              Pour aller plus vite, ou dans le produit lui-même, avec les tests qui prouvent qu&apos;il fait ce qu&apos;il
              annonce. <Link href="/ia">Voir mes projets IA</Link>
            </p>,
          ],
          [
            "Avant",
            `${S.clients.early_missions.names}, puis ${S.clients.disneyland.name}. En freelance depuis ${S.person.freelance_since}.`,
          ],
        ]}
      />
    </Page>
  );
}
