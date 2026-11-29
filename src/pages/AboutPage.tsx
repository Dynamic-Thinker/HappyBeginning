import { useEffect } from 'react'
import PageHeader from '../components/PageHeader'
import PageAtmosphere from '../components/PageAtmosphere'
import AboutSection from '../sections/AboutSection'
import GoogleReviewsSection from '../components/GoogleReviewsSection'

export default function AboutPage() {
  useEffect(() => {
    document.title = 'Our Story: Hari Haran & Ambika | Happy Beginning Chennai'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'A mother and son, a restaurant that made no profit, and a fresh start. See how Hari Haran, who entered food at 19, built Happy Beginning in Mogappair East, Chennai.'
      )
    }
  }, [])

  return (
    <div className="relative min-h-screen pb-20 overflow-visible bg-gradient-to-b from-[#FFFDF9] via-[#FFF8EE] to-[#EBF3FF] dark:from-[#070d1e] dark:via-[#091126] dark:to-[#0d1733]">
      <PageAtmosphere variant="about" />

      <div className="relative z-10">
        <PageHeader
          badge="Behind the Brand"
          title="Our Story & Founders"
          subtitle="Meet Ambika and Hari Haran, the founders behind Happy Beginning."
          breadcrumbs={[{ label: 'About Us' }]}
        />

        <div id="story">
          <AboutSection />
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
