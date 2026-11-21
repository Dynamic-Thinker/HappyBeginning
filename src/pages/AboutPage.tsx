import { useEffect } from 'react'
import PageHeader from '../components/PageHeader'
import AboutSection from '../sections/AboutSection'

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
    <div className="min-h-screen pb-16" style={{ backgroundColor: 'var(--color-bg)' }}>
      <PageHeader
        badge="Chennai Dessert Brand"
        title="Our Story &amp; Founders"
        subtitle="Meet Ambika and Hari Haran, the founders behind Happy Beginning in Mogappair East, Chennai."
        breadcrumbs={[{ label: 'About Our Brand' }]}
      />

      <div className="-mt-12">
        <AboutSection />
      </div>
    </div>
  )
}
