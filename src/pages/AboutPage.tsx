import { useEffect } from 'react'
import PageHeader from '../components/PageHeader'
import PageAtmosphere from '../components/PageAtmosphere'
import AboutSection from '../sections/AboutSection'
import GoogleReviewsSection from '../components/GoogleReviewsSection'

export default function AboutPage() {
  useEffect(() => {
    document.title = 'About Happy Beginning | Chennai Dessert Brand | Mogappair East'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Meet Ambika and Hari Haran, founders of Happy Beginning, a Chennai dessert brand making affordable, quality bowl cakes and waffles in Mogappair East.'
      )
    }
  }, [])

  return (
    <div className="relative min-h-screen pb-20 overflow-visible bg-gradient-to-b from-[#FFFDF9] via-[#FFF8EE] to-[#EBF3FF] dark:from-[#070d1e] dark:via-[#091126] dark:to-[#0d1733] hb-decor-stage">
      <PageAtmosphere variant="about" />

      <div className="relative z-10">
        <PageHeader
          badge="Chennai Dessert Brand"
          title="Our Story & Founders"
          subtitle="Meet Ambika and Hari Haran, the founders behind Happy Beginning in Mogappair East, Chennai."
          breadcrumbs={[{ label: 'About Our Brand' }]}
        />

        <div id="story">
          <AboutSection hideHeader={true} />
        </div>

        {/* Premium Google Customer Reviews Section */}
        <div id="customer-reviews">
          <div id="reviews">
            <GoogleReviewsSection />
          </div>
        </div>
      </div>
    </div>
  )
}
