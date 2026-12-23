// Écrit par scripts/source-render.mjs depuis source.json et publisher.json : ne pas modifier ici.
// Changer un fait : source.json (l'éditeur et l'hébergeur : source.json d'antwork.fr, puis npm run source:sync-publisher), puis npm run source:render.
export const S = {
  "site": {
    "name": "louisrotellini.fr",
    "url": "https://www.louisrotellini.fr",
    "languages": [
      "fr"
    ],
    "copyright_year": 2026
  },
  "person": {
    "name": "Louis Rotellini",
    "city": "Lille",
    "freelance_since": 2017,
    "web_experience": "Une dizaine d'années de web",
    "roles": {
      "home": "Développeur full-stack freelance",
      "ia": "AI Product Engineer",
      "maintenance": "Développeur web indépendant",
      "cession": "Développeur web"
    },
    "employer": {
      "name": "IÉSEG",
      "role": "Webmaster",
      "since": 2024
    }
  },
  "contact": {
    "email": "louis.rotellini@gmail.com",
    "email_note": "adresse de ce site, mentions légales comprises : louisrotellini.fr est le site personnel de Louis, l'adresse d'Antwork (publisher.json) sert aux sites et produits d'Antwork",
    "linkedin": "https://www.linkedin.com/in/louis-rotellini/",
    "github": "https://github.com/L-Rotellini"
  },
  "clients": {
    "damart": {
      "name": "Damart",
      "since_year": 2020,
      "since": "février 2020",
      "markets": "trois marchés",
      "languages": "deux langues",
      "cms": "Magento"
    },
    "decathlon": {
      "name": "Decathlon",
      "since_year": 2023,
      "since": "avril 2023",
      "landings": {
        "count": 239,
        "year": 2026,
        "as_of": "16 décembre",
        "source": "relevé ContentStack de Louis du 16/12/2026 (créées ou modifiées), fiche decathlon/Activité — Prestation Decathlon.md"
      },
      "cms": "Contentstack"
    },
    "disneyland": {
      "name": "Disneyland Paris",
      "from": 2021,
      "to": 2024
    },
    "early_missions": {
      "from": 2017,
      "to": 2021,
      "names": "Blancheporte, Promod, Crédit Mutuel et La Foir'Fouille"
    },
    "damart_be_size_guide_year": 2026
  },
  "products": {
    "doctap": {
      "url": "https://doctap.app",
      "mistral_retention_days": 30,
      "mistral_retention_source": "Politique de confidentialité de Mistral AI en vigueur depuis le 03/09/2026 (https://legal.mistral.ai/terms/privacy-policy) : « thirty (30) rolling days to monitor abuse », hors rétention zéro et hors API Agents"
    },
    "relancia": {
      "url": "https://relanc-ia.vercel.app/"
    },
    "horizon": {
      "vector": "pgvector 512d avec index HNSW"
    },
    "wordpress_plugins": {
      "count": "Deux",
      "field_editor": "https://wordpress.org/plugins/antwork-field-editor/",
      "field_code": "https://wordpress.org/plugins/antwork-field-code/"
    }
  },
  "offers": {
    "accessibilite": {
      "standard": "RGAA, WCAG 2.1 niveau AA",
      "audit_pages": 17,
      "prices": [
        {
          "id": "audit",
          "label": "Audit sur échantillon",
          "price": "3 900 €"
        },
        {
          "id": "component",
          "label": "Correction d'un composant commun",
          "price": "600 €"
        },
        {
          "id": "content",
          "label": "Correction d'un gabarit de contenu",
          "price": "900 €"
        },
        {
          "id": "form",
          "label": "Correction d'un gabarit à formulaire",
          "price": "1 500 €"
        },
        {
          "id": "verification",
          "label": "Vérification après correction",
          "price": "1 200 €"
        }
      ],
      "reading": "Offerte",
      "tax": "hors taxes"
    },
    "forge": {
      "prices": [
        {
          "id": "light",
          "label": "App légère",
          "price": "dès 3 900 €"
        },
        {
          "id": "standard",
          "label": "App standard",
          "price": "dès 11 900 €"
        }
      ],
      "reading": "Offerts",
      "payment": "Paiement de 50 % à la signature du devis et de 50 % à la livraison",
      "nda_years": "cinq ans",
      "warranty_days": 30,
      "tax": "hors taxes"
    },
    "cession": {
      "steps": "Six étapes",
      "balance_after": "Douze mois après la signature"
    }
  },
  "legal_facts": {
    "eaa": {
      "since": "28 juin 2025",
      "micro_staff": "moins de 10 personnes",
      "micro_turnover": "au plus 2 M€ de chiffre d'affaires annuel ou de total de bilan",
      "sources": "directive (UE) 2019/882 ; Code de la consommation, article L412-13 ; fiche de la DGCCRF sur la directive Accessibilité"
    },
    "connect": {
      "end_of_support": "31 janvier 2027",
      "updates_blocked_since": "mars 2026",
      "forge_ga": "février 2021",
      "sources": "Atlassian, « Connect End of Support: What it means for private/custom apps », « Connect end of support: what it means for custom apps and how to migrate to Forge » et « Getting ready for Connect end of support » ; documentation Atlassian du module de migration Connect vers Forge",
      "sources_urls": [
        "https://developer.atlassian.com/platform/adopting-forge-from-connect/connect-end-of-support-private-apps/",
        "https://www.atlassian.com/blog/developer/connect-end-of-support-what-it-means-for-custom-apps-and-how-to-migrate-to-forge",
        "https://www.atlassian.com/blog/developer/getting-ready-for-connect-end-of-support",
        "https://community.developer.atlassian.com/t/forge-is-now-generally-available-and-in-production/45507"
      ]
    }
  },
  "analytics": {
    "tool": "Vercel Web Analytics",
    "session_hours": 24,
    "source": "https://vercel.com/docs/analytics/privacy-policy",
    "data": "la page vue, le site d'où vous venez, le pays, la région et la ville, le type d'appareil, le système et le navigateur",
    "stats_window": "un mois",
    "stats_window_source": "https://vercel.com/docs/analytics/limits-and-pricing (Hobby : Reporting Window 1 Month, durée garantie de conservation et de consultation ; Vercel peut garder les données plus longtemps)"
  },
  "hosting": {
    "plan": "Hobby",
    "log_retention": "une heure",
    "firewall_view": "les dernières 24 heures",
    "firewall_view_source": "https://vercel.com/docs/vercel-firewall/firewall-observability (« The default time period for the traffic view is the past day »)",
    "log_retention_source": "https://vercel.com/docs/plans/hobby (journaux d'exécution : 1 heure en Hobby)",
    "plan_decision": "Louis : antwork.fr et ce site restent sur le plan Hobby du compte de Louis, passage au plan Pro si Vercel le demande (fiche Branding — Antwork)",
    "log_retention_note": "durée des journaux d'exécution consultables par le client en Hobby ; Vercel garde en outre des données d'usage pour son propre compte (DPA §2.11 et §4.b)"
  },
  "privacy": {
    "email_tool": "Gmail (Google)",
    "email_retention": "trois ans après notre dernier échange",
    "email_retention_decision": "Claude, sur délégation, 12/12/2026 : durée recommandée par la CNIL pour les contacts commerciaux (référentiel gestion commerciale), allongée des durées légales pour les pièces d'une mission (factures : dix ans)",
    "transfer_framework": "Data Privacy Framework UE-États-Unis",
    "transfer_source": "https://vercel.com/kb/guide/is-vercel-certified-under-dpf ; Google LLC, liste du Data Privacy Framework (dataprivacyframework.gov)",
    "authority": "CNIL",
    "authority_url": "https://www.cnil.fr/fr/plaintes",
    "email_provider": "Google Ireland Limited",
    "transfer_adequacy": "décision d'adéquation de la Commission européenne du 10 juillet 2023",
    "host_privacy_url": "https://vercel.com/legal/privacy-notice",
    "linkedin_privacy_url": "https://www.linkedin.com/legal/privacy-policy"
  },
  "publisher": {
    "legal_name": "Louis Rotellini EI",
    "legal_form": "entreprise individuelle",
    "siren": "800 503 476",
    "vat_number": "FR0E800503476",
    "address": "30 rue du Maréchal Foch, 59133 Camphin-en-Carembault, France",
    "phone": "06 15 76 72 72",
    "publication_director": "Louis Rotellini"
  },
  "host": {
    "name": "Vercel Inc.",
    "address": "440 N Barranca Avenue #4133, Covina, CA 91723",
    "country": "États-Unis",
    "phone": "+1 559 288 7060",
    "contact": "https://vercel.com/contact"
  }
} as const;
