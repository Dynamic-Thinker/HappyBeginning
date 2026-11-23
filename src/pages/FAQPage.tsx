import { useEffect } from 'react'
import PageHeader from '../components/PageHeader'
import PageAtmosphere from '../components/PageAtmosphere'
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
    <div className="relative min-h-screen pb-20 overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FFF8EE] to-[#EBF3FF] dark:from-[#070d1e] dark:via-[#091126] dark:to-[#0d1733] hb-decor-stage">
      <PageAtmosphere variant="faq" />

      <div className="relative z-10">
        <PageHeader
          badge="Direct Answers"
          title="Frequently Asked Questions"
          subtitle="Answers about our bowl cakes, Choco Laban, waffles, opening hours, takeaway, allergens and party orders."
          breadcrumbs={[{ label: 'FAQs' }]}
        />

        <div>
          <FAQSection hideHeader={true} />
        </div>
      </div>
    </div>
  )
}
