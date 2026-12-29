import { Page } from "@/components/page";
import { EMAIL, mailto, pageMetadata } from "@/lib/site";
import { S } from "@/lib/source-values";

// Seule page où le téléphone apparaît en clair (obligation légale). Mentions légales et politique de
// confidentialité du site : les faits viennent de source.json et publisher.json (objet S).
export const metadata = pageMetadata({
  path: "/mentions-legales",
  title: "Mentions légales et confidentialité · Louis Rotellini",
  description:
    "Informations légales relatives au site louisrotellini.fr, conformément à la loi pour la confiance dans l'économie numérique, et traitement de vos données personnelles.",
});

export default function MentionsLegales() {
  return (
    <Page
      nav={[
        ["Accueil", "/"],
        ["Contact", "/#contact"],
      ]}
      links={[["Accueil", "/"]]}
    >
      <div className="legal">
        <h1>Mentions légales et confidentialité.</h1>
        <p className="intro">
          Informations légales relatives au site louisrotellini.fr, conformément à la loi pour la confiance dans
          l&apos;économie numérique, et traitement de vos données personnelles.
        </p>
        <div className="legal__sec">
          <h2>Éditeur</h2>
          <div>
            <p>{S.person.name}, entrepreneur individuel (EI).</p>
            <ul>
              <li>SIREN : {S.publisher.siren}</li>
              <li>Numéro de TVA intracommunautaire : {S.publisher.vat_number}</li>
              <li>Adresse : {S.publisher.address}</li>
              <li>Téléphone : {S.publisher.phone}</li>
              <li>Directeur de la publication : {S.publisher.publication_director}</li>
              <li>
                E-mail : <a href={mailto()}>{EMAIL}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="legal__sec">
          <h2>Hébergeur</h2>
          <div>
            <p>
              {S.host.name}, {S.host.address}, {S.host.country}. Téléphone : {S.host.phone}. Contact :{" "}
              <a href={S.host.contact}>{S.host.contact.replace("https://", "")}</a>.
            </p>
          </div>
        </div>
        <div className="legal__sec">
          <h2>Propriété intellectuelle</h2>
          <div>
            <p>
              L&apos;ensemble des contenus présents sur ce site (textes, code, images, structure) est protégé par le
              droit d&apos;auteur. Toute reproduction, même partielle, est soumise à autorisation préalable, sous réserve des exceptions prévues par la loi, dont la courte citation (article L122-5 du Code de la propriété intellectuelle).
            </p>
          </div>
        </div>
        <div className="legal__sec">
          <h2 id="confidentialite">Données personnelles</h2>
          <div>
            <p>
              Le responsable du traitement est {S.person.name}, éditeur du site. Ce site n&apos;a ni compte ni
              formulaire : les seules données que vous me transmettez vous-même sont celles de vos courriels et de vos messages LinkedIn ; les données
              techniques des visites sont traitées par mon hébergeur, comme expliqué ci-dessous. Ce site
              ne dépose aucun cookie de mesure d&apos;audience ni de publicité ; seul le contrôle anti-robot de
              l&apos;hébergeur peut poser un cookie technique, nécessaire à la sécurité du site.
            </p>
            <h3>Mesure d&apos;audience</h3>
            <p>
              Les visites sont comptées par {S.analytics.tool}, sans cookie. Un visiteur est reconnu par une empreinte
              calculée à partir de la requête, et la session est effacée après {S.analytics.session_hours} heures.
              Seules des statistiques agrégées en ressortent : {S.analytics.data} ; je peux les consulter sur {S.analytics.stats_window}, et {S.host.name} peut les garder plus longtemps. Ce comptage repose sur mon intérêt
              légitime à savoir quelles pages sont lues.
            </p>
            <h3>Hébergement</h3>
            <p>
              Pour vous servir les pages et protéger le site contre les robots, mon hébergeur {S.host.name} traite
              l&apos;adresse IP et les informations techniques de chaque requête. Les journaux d&apos;exécution que je peux consulter sont
              conservés {S.hosting.log_retention}, et le tableau de bord de sécurité de {S.host.name} me montre, par défaut, le trafic sur{" "}
              {S.hosting.firewall_view} par adresse IP ; {S.host.name} garde aussi, pour son propre compte, des données
              d&apos;usage et de sécurité selon sa <a href={S.privacy.host_privacy_url}>politique de confidentialité</a>.
              Ce traitement repose sur mon intérêt légitime à faire fonctionner le site et à le sécuriser.
            </p>
            <h3>Vos messages</h3>
            <p>
              Si vous m&apos;écrivez par e-mail, votre adresse e-mail et votre message sont reçus dans ma messagerie{" "}
              {S.privacy.email_tool}. Je les utilise pour vous répondre et, si nous travaillons ensemble, pour notre
              mission : c&apos;est nécessaire au devis ou au contrat que vous demandez, ou, à défaut, à mon intérêt
              légitime à vous répondre. Je les garde {S.privacy.email_retention}, plus longtemps seulement quand la
              loi l&apos;exige (factures, par exemple). Si vous m&apos;écrivez sur LinkedIn, je reçois votre message sur LinkedIn,
              qui le traite selon sa propre <a href={S.privacy.linkedin_privacy_url}>politique de confidentialité</a> ;
              je l&apos;utilise pour les mêmes finalités, et je supprime la conversation de ma
              messagerie LinkedIn {S.privacy.email_retention} ; elle reste dans la vôtre jusqu&apos;à ce que vous la supprimiez. Je lis et rédige mes messages avec {S.privacy.assistant}, l&apos;assistant d&apos;{S.privacy.assistant_provider}.
            </p>
            <h3>Destinataires et transferts</h3>
            <p>
              Aucune donnée n&apos;est vendue ni cédée. En dehors de LinkedIn, vos données ne sont confiées qu&apos;à {S.host.name}, pour
              l&apos;hébergement et la mesure d&apos;audience, avec ses propres sous-traitants, à {S.privacy.email_provider}, qui
              fournit ma messagerie {S.privacy.email_tool} selon sa propre politique de confidentialité et peut les transférer à Google LLC, et à {S.privacy.assistant_provider}, pour vos messages.{" "}
              {S.host.name} et Google LLC sont établies aux {S.host.country} et
              certifiées au {S.privacy.transfer_framework}, qui fait l&apos;objet d&apos;une{" "}
              {S.privacy.transfer_adequacy}. {S.privacy.assistant_provider} traite vos messages comme responsable du
              traitement distinct, selon <a href={S.privacy.assistant_privacy_url}>sa politique de confidentialité</a> et{" "}
              <a href={S.privacy.assistant_non_user_url}>sa politique pour les personnes qui n&apos;utilisent pas {S.privacy.assistant}</a>,
              notamment aux {S.host.country}, en s&apos;appuyant sur les clauses contractuelles types de la Commission européenne. Sur mon
              compte, le réglage qui lui permettrait d&apos;entraîner ses modèles sur mes conversations est désactivé
              ({S.privacy.assistant_provider} garde des exceptions, notamment pour les contenus signalés, décrites dans sa politique).
            </p>
            <h3>Vos droits</h3>
            <p>
              Vous pouvez à tout moment vous opposer aux traitements fondés sur mon intérêt légitime (mesure
              d&apos;audience, hébergement, réponse à vos messages) en écrivant à <a href={mailto()}>{EMAIL}</a>. Pour
              l&apos;hébergement, je peux maintenir le traitement nécessaire à la sécurité du site (motif légitime et
              impérieux). Pour la mesure d&apos;audience, qui ne vous reconnaît pas d&apos;un jour à l&apos;autre, vous pouvez
              aussi bloquer son script dans votre navigateur.
            </p>
            <p>
              Vous pouvez demander l&apos;accès à vos données, leur rectification, leur effacement, la limitation de leur traitement ou leur portabilité, et définir des directives sur leur sort après votre décès, en écrivant à{" "}
              <a href={mailto()}>{EMAIL}</a>. Vous pouvez aussi adresser une réclamation à la{" "}
              <a href={S.privacy.authority_url}>{S.privacy.authority}</a>.
            </p>
          </div>
        </div>
      </div>
    </Page>
  );
}
