import { createLandingMetadata } from '@/lib/metadata'
import WarmLeadPage from '@/components/WarmLeadPage'

// Warm-lead page: staff text this link to visitors who ask about art design; the counter QR opens it too.
// Copy is final (Tim, 2026-11-28): do not edit. Not for search.
export const metadata = createLandingMetadata({
  title: 'Art made for your home | Solas Gallery',
  description: 'Some walls are waiting for something that does not exist yet — a piece made for that room, that light, those colors.',
  path: '/art-info',
})

export default function ArtInfoPage() {
  return (
    <WarmLeadPage
      headline="Art made for your home"
      paragraphs={[
        'Some walls are waiting for something that does not exist yet — a piece made for that room, that light, those colors. That is the work we do at Solas: we design original art for your home, show you a proof on your own wall photo with a firm price before you commit, and finish the piece by hand in our studio.',
        'It starts with a free planning talk, at the gallery or in your home. Tell us about the space you are thinking of, and we will text you within one business day to set it up.',
      ]}
      signOff="Personal art, designed for your home."
      source="art design / landing"
      questions={[
        { key: 'room', label: 'Which room or space is it for?' },
        { key: 'workFrom', label: "Do you have a photo, an heirloom, or an idea you'd like us to work from?" },
      ]}
      submitLabel="Start the conversation"
    />
  )
}
