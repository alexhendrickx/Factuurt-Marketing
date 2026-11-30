import { z } from 'zod'
import { beta } from '@/content/beta'
import { cleanUtmValue } from '@/lib/utm'

/** Ongeldige UTM-waarde wordt stil gedropt (undefined), nooit een fout. */
const utmField = z.preprocess(cleanUtmValue, z.string().optional())

/**
 * Validatieschema voor de beta-aanmelding, gedeeld door client en server
 * (api/beta). `website` is de honeypot: de route beslist, het schema weigert niet
 * (een bot moet een nep-ok krijgen, geen 422).
 */
export const betaSchema = z
  .object({
    type: z.enum(['vakman', 'partner'], { error: 'Kies of je vakman of boekhouder bent.' }),
    naam: z.string().trim().min(2, 'Vul je naam in.').max(100, 'Dat is wel een erg lange naam.'),
    bedrijf: z.string().trim().min(2, 'Vul je bedrijf in.').max(150, 'Die bedrijfsnaam is te lang.'),
    email: z
      .string()
      .trim()
      .min(1, 'Vul je e-mailadres in.')
      .email('Dit lijkt geen geldig e-mailadres.')
      .max(200, 'Dat e-mailadres is te lang.'),
    gsm: z
      .string()
      .trim()
      .min(6, 'Vul je gsm-nummer in.')
      .max(30, 'Dat nummer is te lang.')
      .regex(/^[0-9+()./\s-]+$/, 'Dit lijkt geen geldig gsm-nummer.'),
    grootte: z.string().trim().min(1, 'Maak een keuze.'),
    consent: z.literal(true, { error: 'Zonder toestemming kunnen we je niet contacteren.' }),
    website: z.string().max(200).optional(),
    utm_source: utmField,
    utm_medium: utmField,
    utm_campaign: utmField,
    utm_content: utmField,
  })
  .refine((v) => beta.types[v.type].sizeOptions.includes(v.grootte), {
    path: ['grootte'],
    message: 'Maak een keuze.',
  })

export type BetaInput = z.infer<typeof betaSchema>
