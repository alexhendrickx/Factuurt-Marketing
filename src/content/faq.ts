export interface FaqEntry {
  /** The objection, in je-vorm, short. */
  question: string
  /** The reassuring answer; domain terms exactly as in the app. */
  answer: string
}

export interface FaqContent {
  heading: string
  /** The main objections, in fixed order. */
  entries: [FaqEntry, FaqEntry, FaqEntry, FaqEntry, FaqEntry]
}

export const faq: FaqContent = {
  heading: 'Vragen',
  entries: [
    {
      question: 'Wat kost Ambacto?',
      answer: 'We bespreken de prijs in het demogesprek.',
    },
    {
      question: 'Werkt het zonder internet?',
      answer: 'Ja. Je werkt op de werf verder en Ambacto stuurt alles door zodra je weer bereik hebt.',
    },
    {
      question: 'Kan ik mijn gegevens meenemen?',
      answer: 'Ja, uit Billit of uit een UBL-bestand.',
    },
    {
      question: 'Verstuurt Ambacto facturen via Peppol?',
      answer: 'Nog niet.',
    },
    {
      question: 'Wie zit erachter?',
      answer: 'Ambacto is gemaakt door Officina Studios, een tech studio in België.',
    },
  ],
}
