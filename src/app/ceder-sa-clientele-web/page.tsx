import { headers } from "next/headers";
import { Hero, Page, Rows } from "@/components/page";
import { Frame, Shown } from "@/components/work";
import { PERSON_ID, SITE_URL, jsonLd, pageMetadata } from "@/lib/site";
import { S } from "@/lib/source-values";

// Page hors menu : la marque de l'en-tête pointe vers la page elle-même, pas vers l'accueil.
const PATH = "/ceder-sa-clientele-web";
const SUBJECT = "Cession de clientèle web";
const PAGE_URL = `${SITE_URL}${PATH}`;

const DESCRIPTION =
  "Vous arrêtez ou vous ralentissez : je rachète votre clientèle de maintenance et d'hébergement. Vos clients gardent un interlocuteur, et vous êtes payé pour ce que vous avez construit.";

export const metadata = pageMetadata({
  path: PATH,
  title: "Céder sa clientèle web · Louis Rotellini",
  description: DESCRIPTION,
});

const DK = S.clients.decathlon;
const DM = S.clients.damart;

const FAQ = [
  [
    "Combien vaut ma clientèle\u00a0?",
    "Je pars de ce que vos clients paient chaque année pour la maintenance et l'hébergement, moins ce que leurs sites coûtent. L'ancienneté des clients et l'état des sites comptent aussi. Je fais ma proposition après avoir vu les contrats, et je vous montre le calcul.",
  ],
  [
    "Et si un client refuse, ou ne répond pas\u00a0?",
    "Aucun client n'est transféré sans avoir dit oui. Celui qui refuse reste avec vous ou va ailleurs, avec ses accès, et son prix est retiré du total. Celui qui ne répond pas, on le relance\u00a0: une réponse à votre courriel suffit.",
  ],
  [
    "Et si un client part dans l'année\u00a0?",
    "L'accord dit à l'avance quels départs réduisent le solde, et lesquels non. Vous le lisez avant de signer.",
  ],
  [
    "Qui va s'occuper de mes clients\u00a0?",
    "Moi. Je suis développeur web, avec une dizaine d'années de métier. Je rachète pour mon propre compte et je reste leur interlocuteur\u00a0; je ne mets pas en relation vendeurs et acheteurs.",
  ],
  [
    "Mes sites sont anciens, est-ce un problème\u00a0?",
    "Pas en soi. Je regarde l'état de chaque site avant la proposition. Un site ancien qui fonctionne continue d'être maintenu\u00a0; une mise à niveau se propose quand le client la demande, après la transition\u00a0; avant, seulement si la sécurité l'exige.",
  ],
  [
    "Mes clients ont déjà payé leur année, comment fait-on\u00a0?",
    "L'année déjà payée se partage entre vous et moi, selon la date du relais. C'est écrit dans l'accord, comme la date à partir de laquelle je m'occupe de chaque site.",
  ],
  [
    "Puis-je faire relire l'accord\u00a0?",
    "Oui, par votre expert-comptable ou votre avocat, avant de signer.",
  ],
  [
    "Je veux continuer encore un peu, est-ce possible\u00a0?",
    "Oui. On peut préparer le relais des mois à l'avance, ou commencer par une partie de vos clients.",
  ],
  [
    "Je ne suis pas encore décidé.",
    "Aucun souci. Un premier échange n'engage à rien, et vous pouvez revenir vers moi quand la question se posera.",
  ],
];

// Données structurées : le service et la FAQ, tirée du même tableau que la page.
const serviceLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Reprise de clientèle web",
      serviceType: "Rachat de la clientèle d'un prestataire web qui arrête son activité",
      description: DESCRIPTION,
      url: PAGE_URL,
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Prestataires web indépendants qui arrêtent ou ralentissent leur activité",
      },
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: PAGE_URL,
        availableLanguage: { "@type": "Language", name: "français", alternateName: "fr" },
      },
      provider: { "@id": PERSON_ID },
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      url: PAGE_URL,
      inLanguage: "fr",
      mainEntity: FAQ.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

export default async function Ceder() {
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <Page
      brand={["Louis Rotellini", PATH]}
      nav={[
        ["Comment ça se passe", "#etapes"],
        ["Vos questions", "#questions"],
        ["Contact", "#contact"],
      ]}
      subject={SUBJECT}
      contact={
        <>
          <h2>Parlons-en, sans nommer personne.</h2>
          <p>
            Quelques lignes suffisent, et un premier échange n&apos;engage à rien. Vous préférez le téléphone&nbsp;?
            Laissez-moi votre numéro, je vous appelle.
          </p>
          <ul>
            <li>Combien de clients et de sites, à peu près</li>
            <li>Avec quoi les sites sont faits</li>
            <li>Quand vous aimeriez arrêter ou lever le pied</li>
          </ul>
        </>
      }
      links={[
        ["louisrotellini.fr", "/"],
        ["Mentions légales et confidentialité", "/mentions-legales"],
      ]}
    >
      <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: jsonLd(serviceLd) }} />
      <Hero
        title={<>Vous passez la main&nbsp;? Je&nbsp;prends le relais auprès de vos clients.</>}
        cta="Parler de ma cession"
      >
        Vous êtes prestataire web, et vous arrêtez ou vous ralentissez. Je suis Louis, développeur web à{" "}
        {S.person.city}. Je travaille pour {DK.name} et {DM.name}, et je rachète votre clientèle de maintenance et
        d&apos;hébergement. Vos clients gardent un interlocuteur, et vous êtes payé pour ce que vous avez construit.
      </Hero>

      <section className="show" aria-labelledby="t-qui">
        <h2 id="t-qui">De Decathlon au restaurant du coin, ils me confient leurs pages et leurs sites.</h2>
        <div className="grid">
          <Shown
            size="large"
            name={`${DK.name}, depuis ${DK.since_year}`}
            links={[
              ["Heures calmes", "https://www.decathlon.fr/lp/i/heures-calmes"],
              ["Rappels produits", "https://www.decathlon.fr/lp/i/rappels-produits"],
            ]}
            note="Visuel : ma maquette"
            kind="dk7"
            media={
              <>
                <Frame name="decathlon-calmes" sizes="(max-width: 760px) 76vw, 38vw" priority />
                <Frame name="decathlon-calmes-telephone" sizes="(max-width: 760px) 34vw, 16vw" />
              </>
            }
          >
            Les pages de ses services et de ses opérations&nbsp;: {DK.published.count} publiées en {DK.published.year}.
          </Shown>
          <Shown
            size="small"
            name={`${DM.name}, depuis ${DM.since_year}`}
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
            La page d&apos;accueil de chaque campagne, que je monte pour {DM.markets} et en {DM.languages}.
          </Shown>
          <Shown
            size="third"
            name={"Quai\u00a038"}
            links={[["Ouvrir le site", "https://quai38-lille.fr/"]]}
            kind="t3"
            media={<Frame name="quai38-accueil" sizes="(max-width: 760px) 92vw, 31vw" />}
          >
            Un restaurant de Lille. J&apos;ai refait son site en gardant son identité.
          </Shown>
          <Shown
            size="third"
            name="Les Petites Expériences"
            links={[["Ouvrir le site", "https://www.lespetitesexperiences.com"]]}
            kind="t3"
            media={<Frame name="lpe" sizes="(max-width: 760px) 92vw, 31vw" />}
          >
            Un site WordPress que j&apos;entretiens&nbsp;: mises à jour, sauvegardes, évolutions.
          </Shown>
          <Shown
            size="third"
            name="Les Petites Jambes"
            links={[["Ouvrir le site", "https://www.lespetitesjambes.com"]]}
            kind="t3"
            media={<Frame name="lpj" sizes="(max-width: 760px) 92vw, 31vw" />}
          >
            L&apos;autre site WordPress du même propriétaire, que j&apos;entretiens aussi.
          </Shown>
        </div>
      </section>

      <Rows
        id="etapes"
        steps
        title="Vos clients ne savent rien tant que l’accord n’est pas signé."
        rows={[
          [
            "On se parle",
            "Vous me décrivez vos clients sans les nommer. Avant de voir vos contrats, je signe un engagement de confidentialité.",
          ],
          [
            "Je vous fais une proposition écrite",
            "Un prix, son calcul et un calendrier. Si je ne peux pas reprendre, je vous le dis.",
          ],
          ["On signe un accord", "Le prix de chaque client, le calcul du solde et les dates, noir sur blanc."],
          ["Vous prévenez vos clients", "Le message vient de vous. Chacun donne son accord en y répondant."],
          [
            "On signe l’acte de cession",
            <div key="acte">
              <p>
                Je reprends les accès un par un. Votre nom reste visible pendant la transition, et vous restez joignable
                le temps prévu dans l&apos;accord.
              </p>
              <strong>Premier versement</strong>
            </div>,
          ],
          [
            "Un an après, on fait le compte",
            <div key="compte">
              <p>Le solde est calculé sur les clients qui sont encore là. L&apos;accord dit d&apos;avance quels départs ne le réduisent pas.</p>
              <strong>Second versement</strong>
            </div>,
          ],
        ]}
      >
        <p className="note">
          Par exemple&nbsp;: dix clients disent oui, puis l&apos;un d&apos;eux part dans l&apos;année et ce départ compte. Le premier versement
          est calculé sur dix clients, le second sur neuf.
        </p>
      </Rows>

      <Rows
        id="reprise"
        title="Je reprends à partir d’un seul client."
        rows={[
          ["La maintenance", "Mises à jour, sauvegardes, sécurité, petites modifications demandées par vos clients."],
          [
            "L’hébergement et les domaines",
            "Le compte reste où il est, ou je déplace le site, selon ce qui est le plus simple pour le client.",
          ],
          [
            "Les contrats, ou la facture annuelle",
            "Repris tels qu'ils sont, même sans contrat signé. On regarde leurs conditions ensemble avant ma proposition.",
          ],
          [
            "Les sites WordPress, récents ou anciens",
            "Divi, Elementor, Gutenberg ou thème sur mesure. Pour un site fait autrement, je vous dis avant la proposition si je peux le reprendre.",
          ],
        ]}
      >
        <p className="note">Je ne reprends ni salariés ni local.</p>
      </Rows>

      <section className="sec faq" id="questions" aria-labelledby="t-questions">
        <h2 id="t-questions">Vos questions avant de vous lancer.</h2>
        <div>
          {FAQ.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </Page>
  );
}
