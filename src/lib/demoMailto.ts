import { demo } from '@/content/demo'

type Field = 'naam' | 'bedrijf' | 'gsm' | 'email' | 'grootte'

/** The mail link of the error message, filled with what the visitor typed, so nothing has to be typed twice. */
export function demoMailto(values: Record<Field, string>): string {
  const f = demo.form
  const lines = [
    `${f.naam}: ${values.naam}`,
    `${f.bedrijf}: ${values.bedrijf}`,
    `${f.gsm}: ${values.gsm}`,
    `${f.email}: ${values.email}`,
    `${f.sizeLegend} ${f.sizeOptions.find((o) => o.value === values.grootte)?.label ?? ''}`,
  ]
  return `${f.failedHref}&body=${encodeURIComponent(lines.join('\r\n'))}`
}
