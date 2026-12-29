import Image from "next/image";

// Écrans du site (public/ia/ et public/travaux/) : captures des pages en ligne, des fiches publiées et, pour Decathlon,
// des maquettes. Dimensions des fichiers.
const TALL = [1000, 1484] as const;
const LANDING = [1000, 1385] as const;
const PHONE = [560, 1212] as const;
const WIDE = [1200, 750] as const;

const SHOTS = {
  "ieseg-accueil": [...TALL, "Accueil d'ieseg.fr"],
  "ieseg-lyceen": [...TALL, "Page Lycéen d'ieseg.fr : la prochaine date Parcoursup, puis les deux programmes comparés"],
  "ieseg-etudiant-tel": [...PHONE, "Page Étudiant d'ieseg.fr sur téléphone"],
  "decathlon-calmes": [...LANDING, "Maquette de la page Decathlon Heures calmes"],
  "decathlon-inflator-offert": [1000, 1290, "Maquette de la landing page Decathlon Inflator offert"],
  "decathlon-calmes-telephone": [...PHONE, "Maquette de la page Heures calmes sur téléphone"],
  "damart-fr": [...TALL, "Accueil de Damart Belgique, en français"],
  "damart-nl-tel": [...PHONE, "Accueil de Damart Belgique sur téléphone, en néerlandais"],
  doctap: [1600, 1033, "Accueil de DocTap : vos comptes rendus en PDF"],
  "doctap-tel-1": [...PHONE, "DocTap : sélectionner, recadrer, obtenir le PDF"],
  "doctap-tel-3": [...PHONE, "DocTap : l'écran où l'on choisit ses photos"],
  "quai38-accueil": [1600, 1250, "Accueil du site Quai 38, restaurant à Lille"],
  "size-chart": [1600, 900, "Antwork Size Chart : le guide des tailles ouvert sur une fiche produit, la taille choisie surlignée"],
  "field-editor": [...WIDE, "Antwork Field Editor : des champs modifiés dans la liste des articles de WordPress"],
  "field-code": [...WIDE, "Antwork Field Code : le code PHP d'un champ, sous le groupe de champs"],
  "picture-set": [1200, 675, "Picture Set : la même photo en PNG et en AVIF, comparée dans Figma"],
  "tracing-paper": [...WIDE, "Tracing Paper : une maquette superposée à la page en ligne"],
  "glass-headers-regles": [1024, 640, "Glass Headers : les règles d'en-têtes HTTP d'un profil"],
  lpe: [960, 600, "Accueil du site Les Petites Expériences, sous WordPress"],
  lpj: [960, 600, "Accueil du site Les Petites Jambes, sous WordPress"],
} as const;

export type ShotName = keyof typeof SHOTS;

const FILES: Partial<Record<ShotName, string>> = {
  lpe: "/travaux/wordpress-les-petites-experiences.jpg",
  lpj: "/travaux/wordpress-les-petites-jambes.jpg",
};

export function Screen({ name, sizes, priority = false }: { name: ShotName; sizes: string; priority?: boolean}) {
  const [width, height, alt] = SHOTS[name];
  return <Image src={FILES[name] ?? `/ia/${name}.jpg`} alt={alt} width={width} height={height} sizes={sizes} priority={priority} fetchPriority={priority ? "high" : undefined} />;
}
