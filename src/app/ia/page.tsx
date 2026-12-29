import { Hero, Page, Rows } from "@/components/page";
import { Frame, Products, Shown } from "@/components/work";
import { GITHUB_URL, LINKEDIN_URL, pageMetadata } from "@/lib/site";
import { S } from "@/lib/source-values";

// Page des recruteurs : deux projets détaillés, trois autres, les produits publiés, la méthode, le parcours.
export const metadata = pageMetadata({
  path: "/ia",
  title: "Louis Rotellini · AI Product Engineer à Lille",
  description:
    "Je conçois des produits web et IA, et je les mets en production : ieseg.fr, Decathlon, Damart, Quai 38, DocTap et les produits publiés sous ma marque, Antwork.",
});

const P = S.products;
const DK = S.clients.decathlon;

const DM = S.clients.damart;
const DL = S.clients.disneyland;
const EM = S.clients.early_missions;

export default function IA() {
  return (
    <Page
      nav={[
        ["Projets", "#projets"],
        ["Produits", "#produits"],
        ["Méthode", "#methode"],
        ["Parcours", "#parcours"],
        ["Contact", "#contact"],
      ]}
      contact={<h2>Travailler ensemble&nbsp;? Écrivez‑moi.</h2>}
      links={[
        ["LinkedIn", LINKEDIN_URL],
        ["GitHub", GITHUB_URL],
        ["Accueil", "/"],
        ["Mentions légales et confidentialité", "/mentions-legales"],
      ]}
    >
      <Hero title="Je conçois des produits web et IA, et je les mets en production." cta="Me contacter" also={["LinkedIn", LINKEDIN_URL]}>
        Je suis Louis, {S.person.roles.ia} à {S.person.city}, ou product builder selon les équipes. Je pars d&apos;un
        besoin, je dessine, je construis, et je réponds de ce qui est en ligne. {S.person.employer.role} à l&apos;
        {S.person.employer.name} depuis {S.person.employer.since}, et freelance.
      </Hero>

      <section className="show" id="projets" aria-labelledby="t-projets">
        <h2 id="t-projets" className="skip">
          Projets
        </h2>
        <div className="grid">
          <Shown
            id="ieseg"
            size="full"
            name="IÉSEG"
            links={[
              ["Page lycéen", "https://www.ieseg.fr/profils/lyceen/"],
              ["Page étudiant", "https://www.ieseg.fr/profils/etudiant/"],
              ["Accueil", "https://www.ieseg.fr/"],
            ]}
            kind="ie"
            media={
              <>
                <Frame name="ieseg-lyceen" sizes="(max-width: 760px) 80vw, 46vw" priority />
                <Frame name="ieseg-etudiant-tel" sizes="(max-width: 760px) 40vw, 18vw" priority />
                <Frame name="ieseg-accueil" sizes="(max-width: 760px) 1px, 46vw" />
              </>
            }
            after={[
              [
                "Le besoin",
                "Un lycéen veut savoir quand candidater et quel programme choisir. Sa page s'ouvre sur la prochaine date Parcoursup, puis compare les deux programmes côte à côte.",
              ],
              [
                "Mes choix",
                "Entre la maquette et le code, l'IA oubliait des éléments ou en ajoutait. J'ai posé une seule source pour les textes, les chiffres et les dates. La maquette doit lui être identique, et le site identique à la maquette.",
              ],
              [
                "Aujourd’hui",
                "En ligne, et d'autres pages suivent. Conçu et réalisé dans mon poste, au sein du pôle web, avec Claude Code et Claude Design.",
              ],
            ]}
          >
            L&apos;accueil et les pages Lycéen et Étudiant d&apos;une école de commerce, repensés selon qui les lit.
          </Shown>
          <Shown
            id="doctap"
            size="full"
            name="DocTap"
            links={[["Ouvrir DocTap", P.doctap.url]]}
            kind="doc"
            media={
              <>
                <Frame name="doctap" sizes="(max-width: 760px) 84vw, 62vw" />
                <Frame name="doctap-tel-3" sizes="(max-width: 760px) 40vw, 18vw" />
              </>
            }
            after={[
              [
                "Le besoin",
                "Dans la santé à domicile, une utilisatrice plaçait à la main, dans Word, ses photos de comptes rendus de patients, deux par feuille, pour les imprimer. DocTap les recadre et prépare le PDF.",
              ],
              [
                "Mes choix",
                "J'ai refusé d'en faire un coffre de dossiers de patients\u00a0: l'outil rend service sans devenir une base de données de santé. Quand l'IA transcrit un document, l'utilisatrice relit avant le PDF.",
              ],
              [
                "Aujourd’hui",
                `En production, en phase pilote. Aucun document conservé côté serveur par DocTap\u00a0: ni base, ni espace de fichiers. En mode IA, Mistral conserve entrées et sorties ${P.doctap.mistral_retention_days} jours.`,
              ],
            ]}
          >
            Des photos de documents, un PDF prêt à imprimer. Une application web pour téléphone, à moi, avec Next.js,
            TypeScript, IndexedDB et pdf-lib.
          </Shown>
          <Shown
            id="decathlon"
            size="third"
            name={DK.name}
            links={[
              ["Heures calmes", "https://www.decathlon.fr/lp/i/heures-calmes"],
              ["Rappels produits", "https://www.decathlon.fr/lp/i/rappels-produits"],
            ]}
            note="Visuel : ma maquette"
            kind="dk3"
            media={
              <>
                <Frame name="decathlon-calmes" sizes="(max-width: 760px) 76vw, 26vw" />
                <Frame name="decathlon-calmes-telephone" sizes="(max-width: 760px) 34vw, 12vw" />
              </>
            }
          >
            {DK.published.count} pages publiées en {DK.published.year}. Pour les récentes, je maquette avec l&apos;IA
            l&apos;ordinateur et le téléphone, textes compris, puis je monte la page sans développement à part.
          </Shown>
          <Shown
            id="damart"
            size="third"
            name={DM.name}
            links={[
              ["Belgique FR", "https://www.damart.be/fr_be"],
              ["Belgique NL", "https://www.damart.be/nl_be"],
              ["Luxembourg", "https://www.damart.lu/"],
            ]}
            kind="dm3"
            media={
              <>
                <Frame name="damart-fr" sizes="(max-width: 760px) 76vw, 26vw" />
                <Frame name="damart-nl-tel" sizes="(max-width: 760px) 34vw, 12vw" />
              </>
            }
          >
            La page d&apos;accueil de chaque campagne, sur {DM.markets} et en {DM.languages}, depuis {DM.since_year}. Je la
            monte dans {DM.cms}.
          </Shown>
          <Shown
            size="third"
            name={"Quai\u00a038"}
            links={[["Ouvrir le site", "https://quai38-lille.fr/"]]}
            kind="q3"
            media={<Frame name="quai38-accueil" sizes="(max-width: 760px) 92vw, 60vw" />}
          >
            Un restaurant de Lille, refait sans WordPress en gardant son identité. Chaque annonce porte sa date de début et
            sa date de fin&nbsp;: elle apparaît et disparaît seule.
          </Shown>
        </div>
      </section>

      <Products
        title="Et mes propres produits, publiés sous la marque Antwork."
        line="Je les conçois, je les dessine et je les code avec l'IA."
      />

      <Rows
        id="essais"
        title="Pas encore publiés, à l’essai ou arrêtés."
        rows={[
          [
            "Jouriel",
            "Pour les boutiques Shopify\u00a0: chaque matin, les ventes de la veille partent à une plateforme agréée, pour l'e-reporting de la TVA. Testé en bac à sable.",
          ],
          [
            "RelancIA, prototype",
            <p key="relancia">
              Un agent qui rédige les relances de factures dans la voix de celui qui les envoie, à partir de ses propres
              exemples. L&apos;utilisateur relit et envoie lui-même. <a href={P.relancia.url}>Ouvrir le prototype</a>, sur
              ordinateur.
            </p>,
          ],
          [
            "Horizon, arrêté",
            "Quatre agents spécialisés interrogent une base de fiches commune, un routeur choisit l'agent à chaque message. Le modèle ne peut pas écrire en base\u00a0: l'écriture attend une validation humaine.",
          ],
        ]}
      />

      <Rows
        id="methode"
        title="Ma méthode pour rendre fiable un système faillible."
        rows={[
          [
            "Un besoin d’abord",
            "L'IA vient quand le besoin la demande. Parfois, une règle suffit et il n'y a pas d'IA du tout.",
          ],
          [
            "Une seule source",
            "Textes, chiffres et dates vivent à un seul endroit, et tout le reste en découle. Un écart se voit tout de suite.",
          ],
          [
            "La frontière entre règle et modèle",
            "Décider où une règle dure s'impose et où le modèle peut trancher. Un étage déterministe passe avant le modèle chaque fois que c'est possible.",
          ],
          [
            "Des évals",
            "Verdict et raisonnement mesurés séparément, tests de non-régression, citations vérifiées mécaniquement, modèles épinglés à une version.",
          ],
          [
            "L’IA dirigée, la décision gardée",
            "Je pilote Claude Code\u00a0: cadrage, étapes livrables, revue du code par un agent séparé sur un contexte neuf. Ce qui part en production, c'est moi qui le tranche.",
          ],
        ]}
      />

      <Rows
        id="parcours"
        title="Du développement web aux produits IA."
        rows={[
          [
            "Aujourd’hui",
            `${S.person.employer.role} à l'${S.person.employer.name} depuis ${S.person.employer.since}, où je développe en front-end et en PHP, et freelance pour ${DK.name} depuis ${DK.since_year} et ${DM.name} depuis ${DM.since_year}. Je construis mes produits IA à côté.`,
          ],
          [
            "Avant",
            `L'intégration d'abord, puis le développement front-end sur plusieurs CMS. ${DL.name} de ${DL.from} à ${DL.to}, en équipe agile. Missions freelance d'intégration front-end de ${EM.from} à ${EM.to}\u00a0: ${EM.names}.`,
          ],
        ]}
      />
    </Page>
  );
}
