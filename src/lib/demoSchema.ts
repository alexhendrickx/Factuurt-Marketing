import { z } from 'zod'
import { demo } from '@/content/demo'
import { cleanUtmValue } from '@/lib/utm'

/** Ongeldige UTM-waarde wordt stil gedropt (undefined), nooit een fout. */
const utmField = z.preprocess(cleanUtmValue, z.string().optional())

const sizeValues = demo.form.sizeOptions.map((o) => o.value) as [string, ...string[]]

/**
 * Validatieschema voor de demo-aanvraag (D-007), gedeeld door client en server
 * (api/demo). `website` is de honeypot: de route beslist, het schema weigert niet
 * (een bot moet een nep-ok krijgen, geen 422). `bedrijf` is optioneel, zoals in het formulier.
 */
export const demoSchema = z.object({
  naam: z.string().trim().min(2, 'Vul je naam in.').max(100, 'Dat is wel een erg lange naam.'),
  bedrijf: z.string().trim().max(150, 'Die bedrijfsnaam is te lang.').optional().default(''),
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
  grootte: z.enum(sizeValues, { error: 'Maak een keuze.' }),
  consent: z.literal(true, { error: 'Zonder toestemming kunnen we je niet contacteren.' }),
  website: z.string().max(200).optional(),
  utm_source: utmField,
  utm_medium: utmField,
  utm_campaign: utmField,
  utm_content: utmField,
})

export type DemoInput = z.infer<typeof demoSchema>
