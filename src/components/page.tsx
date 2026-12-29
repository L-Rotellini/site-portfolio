import Image from "next/image";
import Link from "next/link";
import { Ant } from "@/components/ant";
import { mailto, EMAIL } from "@/lib/site";
import { S } from "@/lib/source-values";

// La coque commune : en-tête, contenu, pied sombre avec la fourmi. Un lien interne passe par Link, une ancre par a.
export type Go = [label: string, href: string];

function To({ go: [label, href] }: { go: Go }) {
  return href.startsWith("/") ? <Link href={href}>{label}</Link> : <a href={href}>{label}</a>;
}

export function Page({
  brand = ["Louis Rotellini, accueil", "/"],
  nav,
  links,
  contact,
  subject,
  children,
}: {
  brand?: Go;
  nav: Go[];
  links: Go[];
  contact?: React.ReactNode;
  subject?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <header className="top">
        <Link className="brand" href={brand[1]} aria-label={brand[0]}>
          <Ant />
          <span>{S.person.name}</span>
        </Link>
        <nav aria-label="Navigation principale">
          {nav.map((go) => (
            <To key={go[1]} go={go} />
          ))}
        </nav>
      </header>
      <main id="contenu">{children}</main>
      <footer className={contact ? "end" : "end end--short"} id={contact ? "contact" : undefined}>
        <Ant className="end__ant" />
        {contact && (
          <div>
            {contact}
            <a className="mail" href={mailto(subject)}>
              {EMAIL}
            </a>
          </div>
        )}
        <nav aria-label="Pied de page">
          <span>
            © {S.site.copyright_year} {S.person.name}, entrepreneur individuel près de {S.person.city}
          </span>
          {links.map((go) => (
            <To key={go[1]} go={go} />
          ))}
        </nav>
      </footer>
    </>
  );
}

// Premier écran : une phrase en grand, puis qui parle et comment écrire.
export function Hero({ title, cta, also, children }: { title: React.ReactNode; cta: string; also?: Go; children: React.ReactNode }) {
  return (
    <div className="hero">
      <h1>{title}</h1>
      <div className="me">
        <Image src="/louis-rotellini.jpg" alt="Portrait de Louis Rotellini" width={640} height={640} sizes="96px" priority />
        <p>{children}</p>
        <div className="me__go">
          <a className="btn" href="#contact">
            {cta}
          </a>
          {also && <To go={also} />}
        </div>
      </div>
    </div>
  );
}

// Une section de texte : un titre, puis des lignes séparées par un filet. steps : lignes numérotées, dans l'ordre.
export function Rows({ id, title, steps, rows, children }: { id: string; title: React.ReactNode; steps?: boolean; rows: [name: string, text: React.ReactNode][]; children?: React.ReactNode }) {
  const List = steps ? "ol" : "ul";
  return (
    <section className="sec" id={id} aria-labelledby={`t-${id}`}>
      <h2 id={`t-${id}`}>{title}</h2>
      <List className={steps ? "rows rows--steps" : "rows"}>
        {rows.map(([name, text]) => (
          <li key={name}>
            <h3>{name}</h3>
            <div>{typeof text === "string" ? <p>{text}</p> : text}</div>
          </li>
        ))}
      </List>
      {children}
    </section>
  );
}
