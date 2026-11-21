import { useEffect } from 'react'
import PageHeader from '../components/PageHeader'
import FAQSection from '../sections/FAQSection'

export default function FAQPage() {
  useEffect(() => {
    document.title = 'Frequently Asked Questions | Happy Beginning Mogappair East'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Find answers about Happy Beginning bowl cakes, Choco Laban, waffles, opening hours, takeaway, allergens and party orders in Mogappair East.'
      )
    }
  }, [])

  return (
    <div className="min-h-screen pb-16" style={{ backgroundColor: 'var(--color-bg)' }}>
      <PageHeader
        badge="Direct Answers"
        title="Questions About Happy Beginning"
        subtitle="Frequently asked questions about our bowl cakes, Choco Laban bowls, waffles, opening hours, takeaway, and ingredients."
        breadcrumbs={[{ label: 'FAQs' }]}
      />

      <div className="-mt-12">
        <FAQSection />
      </div>
    </div>
  )
}
