import Link from 'next/link'
import WarmLeadForm, { type WarmLeadQuestion } from './WarmLeadForm'

/**
 * Warm-lead page: logo, headline, the final copy, one form. No nav or footer
 * (see BARE_PATHS). Copy is passed in verbatim by each page.
 */
export default function WarmLeadPage({
  headline,
  paragraphs,
  signOff,
  source,
  questions,
  submitLabel,
}: {
  headline: string
  paragraphs: string[]
  signOff?: string
  source: string
  questions: WarmLeadQuestion[]
  submitLabel: string
}) {
  return (
    <div className="sg-lead">
      <Link href="/" className="sg-lead-logo" aria-label="Solas Gallery home">
        <img src="/brand/solas.svg" alt="Solas Gallery" width={70} height={66} />
      </Link>
      <h1>{headline}</h1>
      <div className="sg-lead-copy">
        {paragraphs.map((p) => (
          <p key={p.slice(0, 32)}>{p}</p>
        ))}
        {signOff ? <p className="sg-lead-signoff">{signOff}</p> : null}
      </div>
      <WarmLeadForm source={source} questions={questions} submitLabel={submitLabel} />
    </div>
  )
}
