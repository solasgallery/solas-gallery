import { createLandingMetadata } from '@/lib/metadata'
import WarmLeadPage from '@/components/WarmLeadPage'

// Warm-lead page: staff text this link to visitors who ask about portraits; the counter QR opens it too.
// Copy is final (Tim, 2026-11-28): do not edit. Not for search.
export const metadata = createLandingMetadata({
  title: 'Your family, as art | Solas Gallery',
  description: 'A portrait at Solas starts as a design project, not a photo session.',
  path: '/portrait-info',
})

export default function PortraitInfoPage() {
  return (
    <WarmLeadPage
      headline="Your family, as art"
      paragraphs={[
        'A portrait at Solas starts as a design project, not a photo session. We plan it with you first — who is in it, where it will hang, what it should feel like years from now — then we make the portraits, show you printed proofs in person, and design the finished piece for your wall.',
        'It begins with a free planning talk. The design and creation fee is $295, and it is fully refundable, even after you have seen your portraits. There is no purchase required.',
        'Tell us a little about what you are imagining, and we will text you within one business day to set up your planning talk.',
      ]}
      signOff="Personal art, designed for your home."
      source="portrait / landing"
      questions={[
        { key: 'people', label: 'How many people will be in the portrait?' },
        { key: 'when', label: 'When are you thinking?' },
      ]}
      submitLabel="Start the conversation"
    />
  )
}
