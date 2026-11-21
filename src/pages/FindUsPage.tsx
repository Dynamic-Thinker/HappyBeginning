import { useEffect } from 'react'
import PageHeader from '../components/PageHeader'
import FindUsSection from '../sections/FindUsSection'

export default function FindUsPage() {
  useEffect(() => {
    document.title = 'Find Us | Happy Beginning, Pari Salai, Mogappair East, Chennai'
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Visit Happy Beginning at Block 10, Pari Salai, Mogappair East, Chennai 600037, near the 7H bus depot and opposite A2B. Open 2 PM to 11 PM.'
      )
    }
  }, [])

  return (
    <div className="min-h-screen pb-16" style={{ backgroundColor: 'var(--color-bg)' }}>
      <PageHeader
        badge="Dessert Shop in Mogappair East"
        title="Find Us in Mogappair East"
        subtitle="Visit Happy Beginning at Block 10, Pari Salai, Mogappair East, Chennai 600037, near 7H bus depot, opposite A2B."
        breadcrumbs={[{ label: 'Find Us / Location' }]}
      />

      <div className="-mt-12">
        <FindUsSection />
      </div>
    </div>
  )
}
