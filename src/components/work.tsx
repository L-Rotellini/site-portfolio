import type { Go } from "@/components/page";
import { Screen, type ShotName } from "@/components/shots";
import { S } from "@/lib/source-values";

// Le travail montré : un projet dans son cadre, et la liste des produits publiés.
const P = S.products;

// Lien vers une page en ligne : nofollow vers les sites de clients, pas vers mes propres produits.
const OWN = [P.doctap.url, ...Object.values(P.wordpress_plugins), ...Object.values(P.antwork)] as unknown[];
const rel = (href: string) => (OWN.includes(href) ? undefined : "nofollow");

export function Frame({ name, sizes, priority }: { name: ShotName; sizes: string; priority?: boolean }) {
  return (
    <div className="fr">
      <Screen name={name} sizes={sizes} priority={priority} />
    </div>
  );
}

// Un projet : son nom, une phrase, ses liens, puis ses écrans. kind règle la composition du cadre (site.css) ; size, sa place
// dans la grille ; after, le détail sous les écrans.
export function Shown({
  id,
  size,
  kind,
  name,
  links,
  note,
  media,
  after,
  children,
}: {
  id?: string;
  size: "full" | "large" | "small" | "third";
  kind: string;
  name: string;
  links: Go[];
  note?: string;
  media: React.ReactNode;
  after?: [name: string, text: React.ReactNode][];
  children: React.ReactNode;
}) {
  return (
    <article className={`sh sh--${size}`} id={id}>
      <div className="sh__txt">
        <h3>{name}</h3>
        <p>{children}</p>
        <p className="sh__go">
          {links.map(([label, href]) => (
            <a key={href} href={href} rel={rel(href)}>
              {label}
            </a>
          ))}
          {note && <span>{note}</span>}
        </p>
      </div>
      {/* Le premier lien écrit mène au même endroit : l'image reste hors du parcours clavier. */}
      <a className={`amb amb--${kind}`} href={links[0][1]} rel={rel(links[0][1])} tabIndex={-1} aria-hidden="true">
        {media}
      </a>
      {after && (
        <dl className="trio">
          {after.map(([dt, dd]) => (
            <div key={dt}>
              <dt>{dt}</dt>
              <dd>{dd}</dd>
            </div>
          ))}
        </dl>
      )}
    </article>
  );
}

// Les produits publiés sous la marque Antwork, repris par l'accueil et par /ia.
const PRODUCTS: { name: string; link: Go; pic: ShotName; text: string }[] = [
  {
    name: "Antwork Size Chart",
    link: ["Shopify App Store", P.antwork.size_chart],
    pic: "size-chart",
    text: "Un guide des tailles qui surligne la taille choisie par le client. Le marchand colle son tableau, voit le résultat en direct et l'attribue à ses produits.",
  },
  {
    name: "Antwork Field Editor",
    link: ["WordPress.org", P.wordpress_plugins.field_editor],
    pic: "field-editor",
    text: "Modifier ses champs ACF directement dans la liste des articles, et relire chaque changement avant d'enregistrer.",
  },
  {
    name: "Antwork Field Code",
    link: ["WordPress.org", P.wordpress_plugins.field_code],
    pic: "field-code",
    text: "Le code PHP des champs ACF les plus courants, échappé et prêt à coller dans le thème.",
  },
  {
    name: "Picture Set",
    link: ["Figma Community", P.antwork.picture_set],
    pic: "picture-set",
    text: "Sort de Figma des images AVIF et WebP en plusieurs largeurs, avec le code qui va avec.",
  },
  {
    name: "Tracing Paper",
    link: ["Chrome Web Store", P.antwork.tracing_paper],
    pic: "tracing-paper",
    text: "Pose la maquette sur la page en ligne. Le moindre écart se voit. Aussi sur Edge.",
  },
  {
    name: "Glass Headers",
    link: ["Chrome Web Store", P.antwork.glass_headers],
    pic: "glass-headers-regles",
    text: "Modifie les en-têtes HTTP par profil, pour tester une API ou un site. Aussi sur Edge.",
  },
];

// La liste des produits : sur ordinateur, l'image suit la ligne survolée ou atteinte au clavier (site.css) ; sur téléphone,
// une vignette par ligne.
export function Products({ title, line }: { title: string; line?: string }) {
  return (
    <section className="sec prod" id="produits" aria-labelledby="t-produits">
      <h2 id="t-produits">{title}</h2>
      {line && <p>{line}</p>}
      <div className="prod__in">
        <ul>
          {PRODUCTS.map((p) => (
            <li key={p.name}>
              <span className="thumb" aria-hidden="true">
                <Frame name={p.pic} sizes="96px" />
              </span>
              <a href={p.link[1]}>
                <strong>{p.name}</strong>
                <span>{p.link[0]}</span>
              </a>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
        <div className="prod__pics" aria-hidden="true">
          {PRODUCTS.map((p) => (
            <div className="amb" key={p.name}>
              <Frame name={p.pic} sizes="(max-width: 760px) 1px, 40vw" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
