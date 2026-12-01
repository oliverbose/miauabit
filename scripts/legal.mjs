export const legalCopy = {
  de: {
    imprint: { title: 'Impressum', file: 'impressum.html' },
    privacy: { title: 'Datenschutzhinweise', file: 'datenschutz.html' },
    navigation: 'Rechtliche Informationen', back: 'Zur Reise',
    siteType: 'Diese nicht kommerzielle Website über Jacques und Xena dient ausschließlich persönlichen und familiären Zwecken im Sinne von § 18 Abs. 1 MStV.',
    scope: 'Diese Hinweise gelten für miauabit.de und meowabit.de.',
    sections: [
      {
        title: 'Hosting und Zugriffsprotokolle',
        paragraphs: [
          'Die Website wird von der STRATO GmbH, Otto-Ostrowski-Straße 7, 10249 Berlin, bereitgestellt. Beim Abruf erhält STRATO die IP-Adresse Ihres Geräts und technische Angaben zur Anfrage. Dazu gehören etwa der Zeitpunkt, die abgerufene Ressource, der HTTP-Status und Browserangaben. Die IP-Adresse ist zur Auslieferung der Website erforderlich.',
          'STRATO speichert vollständige IP-Adressen zur Erkennung und Abwehr von Angriffen höchstens sieben Tage. Soweit Zugriffsprotokolle im Hosting-Paket abrufbar sind, stellt STRATO sie bis zu sechs Wochen mit anonymisierten IP-Adressen oder Hostnamen bereit.',
        ],
        sources: [
          ['STRATO zum Datenschutz beim Hosting', 'https://www.strato.de/faq/vertrag/fragen-zur-auftragsverarbeitungsvertrag-avv-und-der-neuen-eu-datenschutzgrundverordnung-dsgvo/'],
          ['STRATO zu den Zugriffsprotokollen', 'https://www.strato.de/faq/hosting/wo-finde-ich-meine-logfiles/'],
        ],
      },
      {
        title: 'Cookies und eingebundene Inhalte',
        paragraphs: [
          'Die Website setzt keine Cookies zur Reichweitenmessung oder Werbung und bindet keine Analyse- oder Trackingdienste ein. Karten, Fotos, Skripte und Stylesheets werden direkt von diesen Websites bereitgestellt.',
        ],
      },
    ],
  },
  en: {
    imprint: { title: 'Legal notice (Impressum)', file: 'impressum.html' },
    privacy: { title: 'Privacy information', file: 'privacy.html' },
    navigation: 'Legal information', back: 'Back to the journey',
    siteType: 'This non-commercial website about Jacques and Xena is for personal and family use only within the meaning of § 18 Abs. 1 MStV (German Interstate Media Treaty).',
    scope: 'This information covers miauabit.de and meowabit.de.',
    sections: [
      {
        title: 'Hosting and access logs',
        paragraphs: [
          'The websites are hosted by STRATO GmbH, Otto-Ostrowski-Straße 7, 10249 Berlin, Germany. When you visit, STRATO receives your device’s IP address and technical request data, such as the time, requested resource, HTTP status and browser information. Your IP address is needed to deliver the website.',
          'STRATO keeps full IP addresses for up to seven days to detect and prevent attacks. Where the hosting plan makes access logs available, STRATO provides up to six weeks of logs with anonymized IP addresses or hostnames.',
        ],
        sources: [
          ['STRATO’s hosting privacy information (German)', 'https://www.strato.de/faq/vertrag/fragen-zur-auftragsverarbeitungsvertrag-avv-und-der-neuen-eu-datenschutzgrundverordnung-dsgvo/'],
          ['STRATO’s information on access logs (German)', 'https://www.strato.de/faq/hosting/wo-finde-ich-meine-logfiles/'],
        ],
      },
      {
        title: 'Cookies and embedded content',
        paragraphs: [
          'The websites use no analytics or advertising cookies and embed no analytics or tracking services. The maps, photos, scripts and stylesheets are served directly by these websites.',
        ],
      },
    ],
  },
};

export const cloudflarePrivacy = {
  de: {
    scope: 'Diese Hinweise gelten für die Vorschau auf Cloudflare Pages.',
    hosting: {
      title: 'Hosting',
      paragraphs: [
        'Cloudflare, Inc. stellt diese Vorschau über Cloudflare Pages bereit. Beim Abruf verarbeitet Cloudflare die IP-Adresse Ihres Geräts und technische Verkehrsdaten, um die Website auszuliefern und zu schützen.',
      ],
      sources: [['Datenschutzhinweise von Cloudflare', 'https://www.cloudflare.com/de-de/privacypolicy/']],
    },
  },
  en: {
    scope: 'This information covers the preview on Cloudflare Pages.',
    hosting: {
      title: 'Hosting',
      paragraphs: [
        'Cloudflare, Inc. hosts this preview on Cloudflare Pages. When you visit, Cloudflare processes your device’s IP address and technical traffic data to deliver and protect the website.',
      ],
      sources: [['Cloudflare privacy policy', 'https://www.cloudflare.com/privacypolicy/']],
    },
  },
};
