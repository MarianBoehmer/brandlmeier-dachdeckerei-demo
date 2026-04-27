/**
 * Local content data for Dachdeckerei Brandlmeier.
 * NO-SANITY MODE — all copy lives here, derived from content-blueprint.json.
 * Section components import the slices they need from this file.
 */

export type Service = {
  title: string;
  shortDescription: string;
  description: string;
};

export type Project = {
  title: string;
  location: string;
  description: string;
  tradeCategory: string;
};

export type Testimonial = {
  quote: string;
  authorInitials: string;
  authorCity: string;
  service: string;
};

export type TrustBarItem = {
  type: string;
  label: string;
};

export type SiteData = typeof siteData;

export const siteData = {
  // ---- Site config ----
  site: {
    name: 'Dachdeckerei Brandlmeier GmbH',
    shortName: 'Brandlmeier',
    tagline: 'Familienbetrieb aus Odelzhausen — seit 1987',
    foundedYear: 1987,
    ownerName: 'Franz Brandlmeier',
    phone: '08134 924710',
    phoneTel: '+498134924710',
    emergencyPhone: '08134 924710',
    emergencyPhoneTel: '+498134924710',
    email: 'info@dachdeckerei-brandlmeier.de',
    domain: 'dachdeckerei-brandlmeier.de',
    address: {
      street: 'Kirchfeldstraße 14',
      plz: '85235',
      city: 'Odelzhausen',
      bundesland: 'Bayern',
      country: 'Deutschland',
    },
    openingHours: 'Mo – Fr: 07:00 – 17:00 Uhr\nNotdienst: 24 Stunden bei Sturmschäden',
    openingHoursShort: 'Mo–Fr 07:00–17:00 · Notdienst rund um die Uhr',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?width=100%25&height=400&hl=de&q=Kirchfeldstra%C3%9Fe%2014%2C%2085235%20Odelzhausen&t=&z=14&ie=UTF8&iwloc=B&output=embed',
    meisterBetrieb: true,
    innungMembership: 'Dachdecker-Innung Oberbayern',
    googleReviewScore: 4.9,
    googleReviewCount: 47,
    legal: {
      companyForm: 'GmbH',
      registerNumber: 'HRB 198547',
      registerCourt: 'Amtsgericht München',
      vatId: 'DE287194532',
    },
  },

  // ---- Hero ----
  hero: {
    eyebrow: 'Familienbetrieb seit 1987 · Innung Oberbayern',
    headline: 'Dachdecker Dachau — und der ganze Landkreis',
    subheadline:
      'Familienbetrieb aus Odelzhausen, gegründet 1987 von meinem Vater. Wir decken, dämmen und reparieren Dächer im gesamten Landkreis Dachau, machen die Spenglerei in eigener Werkstatt und sind bei Sturmschäden rund um die Uhr erreichbar — Meisterbetrieb mit eigenem Team, ohne Subunternehmer.',
    primaryCtaLabel: 'Jetzt Angebot anfragen',
    primaryCtaHref: '/kontakt',
    secondaryCtaLabel: 'Notdienst: 08134 924710',
    secondaryCtaHref: 'tel:+498134924710',
    image: {
      src: '/images/hero-bauernhof-team.png',
      alt: 'Familie Brandlmeier mit ihrem Team auf dem Gerüst eines Bauernhauses im Landkreis Dachau',
      width: 1408,
      height: 791,
    },
  },

  // ---- Services ----
  services: {
    headline: 'Was wir am Dach machen',
    subheadline:
      'Vom kleinen Rinnenschaden bis zur kompletten Neueindeckung. Alles aus einer Hand, ohne Subunternehmer.',
    items: [
      {
        title: 'Dacheindeckung — Neubau und Sanierung',
        shortDescription:
          'Klassische Ziegeldächer, Schiefer oder Betondachsteine — passend zum Haus und zur Region.',
        description:
          'Ob Frankfurter Pfanne auf dem Bauernhaus in Markt Indersdorf oder Naturschiefer auf einem Walmdach in Odelzhausen: Wir decken Dächer so, wie es zur Architektur und zur Wetterlage in Oberbayern passt. Bei Sanierungen prüfen wir vorher Sparren, Lattung und Unterspannbahn — kein Pfusch unterm Ziegel.',
      },
      {
        title: 'Flachdachabdichtung',
        shortDescription:
          'Bitumen oder EPDM — wir reparieren undichte Stellen oder dichten komplett neu ab.',
        description:
          'Flachdächer machen erst Probleme, wenn das Wasser schon im Wohnzimmer steht. Wir setzen je nach Untergrund auf Bitumenschweißbahnen oder EPDM-Folie — beides Materialien, die in Oberbayern auch nach 25 Jahren noch dicht halten. Garagen, Anbauten, Gewerbehallen im Raum Dachau bis Friedberg gehören zu unserem Alltag.',
      },
      {
        title: 'Dachstuhl-Reparatur und Notabdichtung',
        shortDescription:
          'Wenn der Sturm einen Sparren bricht oder Ziegel verschoben hat — wir richten das.',
        description:
          'Nach einem Föhnsturm oder einem Hagelgewitter zählt jede Stunde. Wir kommen mit Plane, Folie und Material vorbei, sichern die Stelle gegen Regen ab und reparieren danach Sparren, Pfetten und Eindeckung sauber. Das Schadensprotokoll für Ihre Versicherung machen wir gleich mit.',
      },
      {
        title: 'Dachrinnen und Spenglerei',
        shortDescription: 'Kupfer, Zink oder Titanzink — komplette Spenglerei aus eigener Werkstatt.',
        description:
          'Spenglerei machen wir noch selbst, nicht ausgelagert. Dachrinnen, Fallrohre, Kehlbleche, Kaminanschlüsse und Ortgangverkleidungen biegen und löten wir in unserer Werkstatt in der Kirchfeldstraße direkt vor Ort. Kupfer hält am bayerischen Wetter problemlos 60 Jahre — das ist auf Dauer billiger als der dritte Zinkrinnen-Tausch in Plastik.',
      },
      {
        title: 'Velux-Dachfenster einbauen',
        shortDescription:
          'Als Velux-Fachpartner bauen wir Dachfenster sauber und dicht in die Lattung ein.',
        description:
          'Mehr Licht im Dachgeschoss, ohne dass es danach reinregnet. Wir sind eingetragener Velux-Partner und bauen Schwingfenster, Klapp-Schwingfenster und Lichtbänder fachgerecht in Sparrenfelder ein — inklusive Eindeckrahmen, Dampfbremse und Innenfutter. Auch bei Bestandsdächern, ohne den Rest aufzureißen. Welcher Eindeckrahmen zu Ihrem Ziegel passt, klären wir vorher beim Aufmaß.',
      },
      {
        title: 'Wärmedämmung am Dach',
        shortDescription:
          'Aufsparren-, Zwischensparren- oder Untersparrendämmung nach GEG-Standard.',
        description:
          'Wer das Dach neu macht, sollte gleich dämmen — die KfW-Förderung holt einen Teil der Kosten zurück. Bei Komplettsanierungen empfehlen wir meist die Aufsparrendämmung, weil sie ohne Wärmebrücken auskommt. Wir rechnen ehrlich durch, was sich bei Ihrem Haus lohnt, und reden nicht jeden Quadratmeter schön.',
      },
      {
        title: 'Photovoltaik-Unterkonstruktion',
        shortDescription: 'Wir setzen die Halterungen — der Elektriker hängt die Module dran.',
        description:
          'Eine PV-Anlage steht und fällt mit der Befestigung in der Lattung. Wir montieren die Dachhaken statisch korrekt, dichten jeden Durchbruch mit passendem Eindeckblech ab und sorgen dafür, dass das Dach auch nach 25 Jahren PV noch dicht ist. Mit dem Elektriker Ihres Vertrauens stimmen wir uns direkt ab.',
      },
      {
        title: '24h-Notdienst bei Sturmschäden',
        shortDescription: 'Telefon dran, Plane drauf — auch nachts und am Wochenende.',
        description:
          'Wenn es bei Föhnsturm um halb elf abends Ziegel von der Traufe wirft, hilft kein Kontaktformular. Rufen Sie unter 08134 924710 an — wir sind in der Regel innerhalb von zwei Stunden mit Notabdichtung vor Ort, im gesamten Landkreis Dachau, in Aichach-Friedberg und im südlichen Pfaffenhofen.',
      },
    ] as Service[],
  },

  // ---- Portfolio ----
  portfolio: {
    headline: 'Dächer aus dem Landkreis',
    images: [
      {
        src: '/images/dachdecker-arbeit.png',
        alt: 'Dachdecker bei der Arbeit auf einem sanierten Bauernhaus-Dach im Landkreis Dachau',
        width: 1408,
        height: 791,
      },
      {
        src: '/images/werkstatt-spenglerei.png',
        alt: 'Spenglerei-Werkstatt mit Kupfer- und Zinkblechen in der Kirchfeldstraße Odelzhausen',
        width: 1408,
        height: 791,
      },
      {
        src: '/images/treppenbau-familie.png',
        alt: 'Familie Brandlmeier auf einer Treppe vor dem Werkhof in Odelzhausen',
        width: 1408,
        height: 791,
      },
    ],
    projects: [
      {
        title: 'Komplette Neueindeckung mit Frankfurter Pfanne',
        location: 'Markt Indersdorf',
        description:
          'Einfamilienhaus aus den 70er Jahren, 180 m² Satteldach. Alte Betondachsteine runter, neue Lattung, Aufsparrendämmung 18 cm und Eindeckung mit roter Frankfurter Pfanne. Inklusive neuer Kupferrinnen.',
        tradeCategory: 'Dacheindeckung',
      },
      {
        title: 'Sanierung Walmdach mit Naturschiefer',
        location: 'Altomünster',
        description:
          'Denkmalgeschütztes Anwesen, Walmdach mit Naturschiefer in altdeutscher Deckung. Komplettsanierung mit historisch passenden Materialien und neuer Spenglerei aus Titanzink an Kehlen und Kaminanschluss.',
        tradeCategory: 'Sanierung',
      },
      {
        title: 'Flachdach-Abdichtung Gewerbehalle mit EPDM',
        location: 'Bergkirchen',
        description:
          '420 m² Flachdach einer Schreinerei, alte Bitumenbahn war seit 22 Jahren drauf und an mehreren Stellen undicht. Komplett zurück auf den Trapezblech-Untergrund, neue Dampfsperre, EPDM-Folie einlagig verlegt.',
        tradeCategory: 'Flachdach',
      },
      {
        title: 'Sturmschaden nach Föhn — Notabdichtung und Reparatur',
        location: 'Petershausen',
        description:
          'Föhnnacht im Februar, drei Sparren angerissen und rund 40 Ziegel weg. Notabdichtung mit Plane noch in der Nacht, in der Folgewoche Sparren ausgetauscht und passende Tonziegel nachverlegt. Versicherung hat ohne Diskussion gezahlt.',
        tradeCategory: 'Notdienst',
      },
      {
        title: 'Velux-Dachfenster im Bestand nachgerüstet',
        location: 'Sulzemoos',
        description:
          'Drei Velux-Schwingfenster in ein bestehendes Sparrendach eingebaut. Eindeckrahmen für Pfannenziegel, innen Verkleidung mit Gipskarton und Dampfbremse. In zwei Tagen drin, ohne dass im Haus großer Schmutz angefallen wäre.',
        tradeCategory: 'Dachfenster',
      },
      {
        title: 'Neue Kupferrinnen am Bauernhaus',
        location: 'Hilgertshausen-Tandern',
        description:
          'Altes Pfettendach mit verrosteten Zinkrinnen aus den 80ern. Komplett neue Dachrinnen aus Kupfer mit halbrundem Profil, neue Fallrohre, Laubgitter und Standrohrbögen. Hält jetzt locker 50 Jahre.',
        tradeCategory: 'Spenglerei',
      },
    ] as Project[],
  },

  // ---- Testimonials ----
  testimonials: {
    headline: 'Was Kunden über uns sagen',
    items: [
      {
        quote:
          'Nach dem Föhnsturm im Januar hatten wir drei Ziegel in der Hofeinfahrt liegen. Bei Brandlmeier durchgerufen, eine Stunde später war der Franz mit Plane und Leiter da. Reparatur am übernächsten Tag, alles sauber, Versicherung hat anstandslos bezahlt.',
        authorInitials: 'M. Huber',
        authorCity: 'Markt Indersdorf',
        service: '24h-Notdienst bei Sturmschäden',
      },
      {
        quote:
          'Wir haben das ganze Dach neu eindecken lassen, mit Aufsparrendämmung und neuen Kupferrinnen. Drei Wochen Baustelle, jeden Tag pünktlich um sieben da, Werkstatt sauber verlassen. Preis genau wie im Angebot — keine Nachforderungen.',
        authorInitials: 'A. Bauer',
        authorCity: 'Odelzhausen',
        service: 'Dacheindeckung — Neubau und Sanierung',
      },
      {
        quote:
          'Drei Velux-Fenster ins Dachgeschoss eingebaut. Beratung im Vorfeld war ehrlich, hat uns von einem teuren Modell sogar abgeraten. Die Jungs haben das in zwei Tagen erledigt, kein Staub im Schlafzimmer, alles dicht.',
        authorInitials: 'S. Reiter',
        authorCity: 'Dachau',
        service: 'Velux-Dachfenster einbauen',
      },
      {
        quote:
          'Unsere Garagen-Flachdächer waren undicht. Andere Firmen wollten gar nicht erst kommen, weil zu klein. Brandlmeier hat das mit EPDM neu gemacht, faires Angebot, in einem Tag fertig. Seit zwei Jahren keinen Tropfen mehr.',
        authorInitials: 'T. Wagner',
        authorCity: 'Bergkirchen',
        service: 'Flachdachabdichtung',
      },
      {
        quote:
          'Herr Brandlmeier hat sich unsere alten Zinkrinnen angeschaut und gesagt, die halten noch ein paar Jahre — andere hätten direkt verkauft. Als sie dann tatsächlich durch waren, hat er saubere Kupferrinnen montiert. So einen Handwerker findet man heute selten.',
        authorInitials: 'G. Lechner',
        authorCity: 'Altomünster',
        service: 'Dachrinnen und Spenglerei',
      },
    ] as Testimonial[],
  },

  // ---- About ----
  about: {
    eyebrow: 'Familie Brandlmeier',
    headline: 'Familie Brandlmeier — drei Jahrzehnte auf dem Dach',
    body:
      'Mein Vater hat den Betrieb 1987 in Odelzhausen gegründet. Damals mit zwei Mann, einem alten Kipper und einem Schuppen am Ortsrand. Ich bin schon als Lehrling auf dem Dach gestanden, habe meinen Meister gemacht und 1998 übernommen. Heute sitzen wir noch immer in Odelzhausen, in der Kirchfeldstraße — nur die Werkstatt ist mittlerweile etwas größer geworden.\n\nUnser Team ist klein und seit Jahren stabil: fünf Gesellen, ein Auszubildender, plus ich. Ich stehe nach wie vor selbst auf dem Dach — das hilft, wenn ein Kunde vorher schon mit dem Chef gesprochen hat, der die Baustelle dann auch leitet. Wir arbeiten ohne Subunternehmer, machen Spenglerei in eigener Werkstatt und sind seit der Gründung Mitglied der Dachdecker-Innung Oberbayern. Für Velux sind wir eingetragener Fachpartner, das war uns wichtig, weil Dachfenster mittlerweile fast jede Sanierung betreffen.\n\nWir bleiben bewusst im Landkreis Dachau und in den angrenzenden Gemeinden — von Markt Indersdorf bis Altomünster, von Bergkirchen bis Petershausen. Das hat einen praktischen Grund: Bei einem Föhnsturm können wir innerhalb von zwei Stunden überall vor Ort sein. Und es hat einen ehrlichen: Die meisten unserer Kunden kennen uns über Nachbarn oder Verwandte. Wenn man weiß, dass der Kunde von übermorgen einen kennt, der schon vor zehn Jahren bei uns ein Dach bekommen hat, arbeitet man automatisch ein bisschen genauer.',
    values: [
      'Eigenes Team, keine Subunternehmer',
      'Innungsmitglied seit Gründung 1987',
      '24 Stunden bei Sturmschäden erreichbar',
      'Spenglerei aus eigener Werkstatt',
      'Velux-Fachpartner für Dachfenster',
    ],
    images: {
      werkstatt: {
        src: '/images/werkstatt-spenglerei.png',
        alt: 'Werkstatt für Spenglerei in der Kirchfeldstraße in Odelzhausen',
        width: 1408,
        height: 791,
      },
      familie: {
        src: '/images/treppenbau-familie.png',
        alt: 'Familie Brandlmeier vor dem Werkhof in Odelzhausen',
        width: 1408,
        height: 791,
      },
    },
  },

  // ---- Contact ----
  contact: {
    eyebrow: 'Direkt zu uns',
    headline: 'Schreiben oder anrufen — Franz meldet sich persönlich',
    subheadline:
      'Werktags zwischen sieben und fünf erreichen Sie uns direkt am Telefon. Bei Sturmschäden auch nachts und am Wochenende — wir sind innerhalb von zwei Stunden vor Ort.',
    inquiryOptions: [
      'Sanierung',
      'Notdienst',
      'Spenglerei',
      'Dachfenster (Velux)',
      'Flachdach',
      'Sonstiges',
    ],
  },

  // ---- TrustBar ----
  trustBarItems: [
    { type: 'meisterbetrieb', label: 'Meisterbetrieb' },
    { type: 'innung', label: 'Innung Oberbayern' },
    { type: 'since-year', label: 'Familienbetrieb seit 1987' },
    { type: 'google-rating', label: '4,9 Sterne bei 47 Bewertungen' },
  ] as TrustBarItem[],

  // ---- Local SEO ----
  localSeo: {
    eyebrow: 'Wo wir arbeiten',
    headline: 'Dachdecker im Landkreis Dachau',
    body:
      'Unser Werkhof liegt in Odelzhausen, mitten im Landkreis Dachau — von hier sind wir in einer Viertelstunde in Dachau, Markt Indersdorf oder Sulzemoos, in zwanzig Minuten in Altomünster, Bergkirchen oder Petershausen. Auch in Hilgertshausen-Tandern, im südlichen Landkreis Pfaffenhofen sowie in Aichach und Friedberg sind wir regelmäßig auf den Dächern. Der Föhn bringt im Herbst und Winter regelmäßig Böen über 100 km/h ins Voralpenland — entsprechend oft sind wir mit Sturmschäden, abgehobenen Ziegeln und beschädigten Kaminanschlüssen unterwegs. Genau deshalb bleiben wir bewusst regional: Im Notfall sind wir schnell da, ohne erst eine Stunde Anfahrt einzukalkulieren.',
    serviceArea: [
      'Odelzhausen',
      'Dachau',
      'Markt Indersdorf',
      'Altomünster',
      'Bergkirchen',
      'Sulzemoos',
      'Petershausen',
      'Hilgertshausen-Tandern',
      'Pfaffenhofen an der Ilm',
      'Aichach',
      'Friedberg',
      'Landkreis Dachau',
    ],
    stats: [
      'Anfahrt < 30 Minuten',
      'Notdienst-Radius 40 km',
      'Innungsmitglied seit 1987',
    ],
  },

  // ---- Sticky Bar ----
  stickyBar: {
    text: 'Sturmschaden? 24h erreichbar.',
    phoneLabel: '08134 924710',
    phoneTel: '+498134924710',
  },

  // ---- SEO ----
  seo: {
    metaTitle: 'Dachdecker Dachau · Brandlmeier — Meisterbetrieb seit 1987',
    metaDescription:
      'Dachdecker für Dachau und den ganzen Landkreis. Familienbetrieb seit 1987, 24h-Notdienst bei Sturmschäden, Spenglerei in eigener Werkstatt. Anruf: 08134 924710.',
    keywords: [
      'Dachdecker Dachau',
      'Dachdeckerei Landkreis Dachau',
      'Dachdecker Odelzhausen',
      'Dachsanierung Dachau',
      'Spenglerei Dachau',
      'Flachdach Landkreis Dachau',
      'Sturmschaden Notdienst Dachau',
      'Velux Dachfenster Dachau',
      'Meisterbetrieb Dachdecker Oberbayern',
    ],
    jsonLdString:
      '{"@context":"https://schema.org","@type":"RoofingContractor","name":"Dachdeckerei Brandlmeier GmbH","alternateName":"Brandlmeier Dachdecker","description":"Dachdeckerei Brandlmeier GmbH, Kirchfeldstraße 14, Odelzhausen — Familienbetrieb in zweiter Generation seit 1987. Dacheindeckung mit Ziegel, Schiefer und Betondachsteinen, Spenglerei aus eigener Werkstatt, Velux-Fachpartner und 24h-Notdienst bei Sturmschäden im Landkreis Dachau.","slogan":"Familienbetrieb aus Odelzhausen — seit 1987 auf den Dächern im Landkreis Dachau.","url":"https://dachdeckerei-brandlmeier.de","telephone":"+49 8134 924710","email":"info@dachdeckerei-brandlmeier.de","address":{"@type":"PostalAddress","streetAddress":"Kirchfeldstraße 14","postalCode":"85235","addressLocality":"Odelzhausen","addressRegion":"Bayern","addressCountry":"DE"},"geo":{"@type":"GeoCoordinates","latitude":48.31942,"longitude":11.19527},"foundingDate":"1987","founder":{"@type":"Person","name":"Franz Brandlmeier","jobTitle":"Dachdeckermeister"},"numberOfEmployees":{"@type":"QuantitativeValue","value":6},"priceRange":"€€","openingHoursSpecification":[{"@type":"OpeningHoursSpecification","dayOfWeek":["https://schema.org/Monday","https://schema.org/Tuesday","https://schema.org/Wednesday","https://schema.org/Thursday","https://schema.org/Friday"],"opens":"07:00","closes":"17:00"},{"@type":"OpeningHoursSpecification","description":"Notdienst bei Sturmschäden","dayOfWeek":["https://schema.org/Monday","https://schema.org/Tuesday","https://schema.org/Wednesday","https://schema.org/Thursday","https://schema.org/Friday","https://schema.org/Saturday","https://schema.org/Sunday"],"opens":"00:00","closes":"23:59"}],"areaServed":[{"@type":"Place","name":"Odelzhausen"},{"@type":"Place","name":"Dachau"},{"@type":"Place","name":"Markt Indersdorf"},{"@type":"Place","name":"Altomünster"},{"@type":"Place","name":"Bergkirchen"},{"@type":"Place","name":"Sulzemoos"},{"@type":"Place","name":"Petershausen"},{"@type":"Place","name":"Hilgertshausen-Tandern"},{"@type":"Place","name":"Pfaffenhofen an der Ilm"},{"@type":"Place","name":"Aichach"},{"@type":"Place","name":"Friedberg"},{"@type":"AdministrativeArea","name":"Landkreis Dachau"}],"aggregateRating":{"@type":"AggregateRating","ratingValue":"4.9","reviewCount":"47","bestRating":"5","worstRating":"1"}}',
  },

  // ---- Legal ----
  legalContent: {
    impressum:
      'Impressum\n\nAngaben gemäß § 5 TMG\n\nDachdeckerei Brandlmeier GmbH\nKirchfeldstraße 14\n85235 Odelzhausen\nDeutschland\n\nVertreten durch:\nFranz Brandlmeier (Geschäftsführer, Dachdeckermeister)\n\nKontakt\nTelefon: 08134 924710\nNotdienst (24 h bei Sturmschäden): 08134 924710\nE-Mail: info@dachdeckerei-brandlmeier.de\n\nRegistereintrag\nEintragung im Handelsregister.\nRegistergericht: Amtsgericht München\nRegisternummer: HRB 198547\n\nUmsatzsteuer-ID\nUmsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:\nDE287194532\n\nAufsichtsbehörde\nHandwerkskammer für München und Oberbayern\nMax-Joseph-Straße 4, 80333 München\n\nBerufsbezeichnung und berufsrechtliche Regelungen\nBerufsbezeichnung: Dachdeckermeister\nVerliehen in: Deutschland\nEs gelten die berufsrechtlichen Regelungen der Handwerksordnung (HwO), einsehbar unter www.gesetze-im-internet.de/hwo.\n\nMitgliedschaften\nDachdecker-Innung Oberbayern\n\nBerufshaftpflichtversicherung\n[Name der Versicherung — bitte ergänzen]\n[Anschrift der Versicherung — bitte ergänzen]\nGeltungsraum: Deutschland\n\nVerantwortlich für den Inhalt nach § 18 Abs. 2 MStV\nFranz Brandlmeier\nKirchfeldstraße 14, 85235 Odelzhausen\n\nEU-Streitschlichtung\nDie Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: https://ec.europa.eu/consumers/odr/\nUnsere E-Mail-Adresse finden Sie oben im Impressum.\n\nVerbraucherstreitbeilegung / Universalschlichtungsstelle\nWir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.\n\nHaftung für Inhalte\nAls Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.\n\nHaftung für Links\nUnser Angebot enthält gegebenenfalls Links zu externen Webseiten Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.\n\nUrheberrecht\nDie durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.',
    datenschutz:
      'Datenschutzerklärung\n\n1. Verantwortlicher\n\nVerantwortlich für die Datenverarbeitung auf dieser Website im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:\n\nDachdeckerei Brandlmeier GmbH\nFranz Brandlmeier (Geschäftsführer)\nKirchfeldstraße 14\n85235 Odelzhausen\nTelefon: 08134 924710\nE-Mail: info@dachdeckerei-brandlmeier.de\n\n2. Allgemeines zur Datenverarbeitung\n\nWir verarbeiten personenbezogene Daten unserer Nutzer grundsätzlich nur, soweit dies zur Bereitstellung einer funktionsfähigen Website sowie unserer Inhalte und Leistungen erforderlich ist. Die Verarbeitung erfolgt regelmäßig nur nach Einwilligung der Nutzer (Art. 6 Abs. 1 lit. a DSGVO) oder auf Grundlage einer der weiteren in Art. 6 DSGVO genannten Rechtsgrundlagen.\n\n3. Erhebung allgemeiner Daten beim Besuch der Website (Server-Logfiles)\n\nBeim Aufruf unserer Website werden durch unseren Hosting-Provider automatisch Informationen in sogenannten Server-Logfiles gespeichert, die Ihr Browser übermittelt:\n\n- IP-Adresse (anonymisiert)\n- Datum und Uhrzeit des Zugriffs\n- Aufgerufene Seite und übertragene Datenmenge\n- Referrer-URL\n- Browser, Betriebssystem und Spracheinstellung\n\nDie Verarbeitung erfolgt zur Sicherstellung des stabilen Betriebs auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse). Die Logfiles werden nach maximal 30 Tagen gelöscht.\n\n4. Cookies und Consent-Banner\n\nUnsere Website verwendet technisch notwendige Cookies, die für den Betrieb der Seite erforderlich sind. Nicht notwendige Cookies (z. B. zur Einbindung von Karten- oder Analysediensten) werden nur nach ausdrücklicher Einwilligung über unser Cookie-Consent-Banner gesetzt. Sie können Ihre Einwilligung jederzeit über den Link im Footer widerrufen.\n\nRechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO bzw. § 25 TTDSG.\n\n5. Kontaktformular und Kontaktaufnahme per E-Mail\n\nWenn Sie uns über das Kontaktformular oder per E-Mail kontaktieren, werden die von Ihnen übermittelten Daten (Name, Telefon, E-Mail-Adresse, Anliegen) ausschließlich zur Bearbeitung Ihrer Anfrage verwendet.\n\nRechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (Vertragsanbahnung) bzw. Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Beantwortung).\n\nDie Daten werden gelöscht, sobald sie für die Erreichung des Zweckes ihrer Erhebung nicht mehr erforderlich sind. Bei einer Beauftragung gelten ergänzend die handels- und steuerrechtlichen Aufbewahrungsfristen (in der Regel 6 bzw. 10 Jahre).\n\n6. Telefonische Kontaktaufnahme und Notdienst\n\nBei einem Anruf — insbesondere im Rahmen unseres 24h-Sturmschaden-Notdienstes — erfassen wir Ihren Namen, Ihre Rückrufnummer und die Art des Schadens, um den Einsatz koordinieren zu können. Die Daten werden nach Abschluss des Auftrags entsprechend den gesetzlichen Aufbewahrungsfristen verwahrt und anschließend gelöscht.\n\n7. Einbindung von Google Maps\n\nAuf unserer Kontaktseite binden wir die Karte des Anbieters Google Maps (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland) ein. Die Einbindung erfolgt erst nach Ihrer Einwilligung über das Cookie-Consent-Banner. Erst nach Aktivierung werden Ihre IP-Adresse sowie weitere Verbindungsdaten an Google übermittelt; die Verarbeitung kann auch in den USA erfolgen. Weitere Informationen finden Sie in der Datenschutzerklärung von Google: https://policies.google.com/privacy.\n\nRechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO.\n\n8. Hosting\n\nUnsere Website wird bei einem Dienstleister innerhalb der Europäischen Union gehostet. Der Anbieter verarbeitet die Daten ausschließlich in unserem Auftrag auf Grundlage eines Auftragsverarbeitungsvertrages gemäß Art. 28 DSGVO.\n\n9. Ihre Rechte als betroffene Person\n\nSie haben das Recht:\n\n- gemäß Art. 15 DSGVO Auskunft über die von uns verarbeiteten personenbezogenen Daten zu verlangen,\n- gemäß Art. 16 DSGVO unverzüglich die Berichtigung unrichtiger Daten zu verlangen,\n- gemäß Art. 17 DSGVO die Löschung Ihrer Daten zu verlangen, soweit gesetzliche Aufbewahrungsfristen nicht entgegenstehen,\n- gemäß Art. 18 DSGVO die Einschränkung der Verarbeitung zu verlangen,\n- gemäß Art. 20 DSGVO Ihre Daten in einem strukturierten, gängigen Format zu erhalten,\n- gemäß Art. 21 DSGVO Widerspruch gegen die Verarbeitung einzulegen,\n- gemäß Art. 7 Abs. 3 DSGVO eine erteilte Einwilligung jederzeit zu widerrufen,\n- gemäß Art. 77 DSGVO Beschwerde bei einer Aufsichtsbehörde einzulegen. In der Regel können Sie sich hierfür an das Bayerische Landesamt für Datenschutzaufsicht (BayLDA), Promenade 18, 91522 Ansbach, wenden.\n\n10. Aktualität dieser Datenschutzerklärung\n\nDiese Datenschutzerklärung ist aktuell gültig und wurde zuletzt im Jahr 2026 angepasst. Durch die Weiterentwicklung unserer Website oder geänderte gesetzliche Vorgaben kann es notwendig werden, diese Datenschutzerklärung zu ändern. Die jeweils aktuelle Version finden Sie jederzeit auf dieser Seite.',
  },
};

export default siteData;
