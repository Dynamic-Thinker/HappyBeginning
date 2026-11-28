import { useEffect } from 'react'
import PageHeader from '../components/PageHeader'
import PageAtmosphere from '../components/PageAtmosphere'
import FAQSection from '../sections/FAQSection'

export default function FAQPage() {
  useEffect(() => {
    document.title = 'FAQ | Questions About Happy Beginning | Mogappair East'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Questions about Happy Beginning dessert shop in Mogappair East, Chennai. Direct answers on opening hours, bowl cakes, waffles, allergens and takeaway.'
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
          subtitle="Quick answers on our menu, timings, takeaway, and bulk orders."
          breadcrumbs={[{ label: 'FAQs' }]}
        />

        <div id="faq-list">
          <FAQSection hideHeader={true} />
        </div>
      </div>
    </div>
  )
}
