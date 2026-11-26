import { useEffect } from 'react'
import PageHeader from '../components/PageHeader'
import PageAtmosphere from '../components/PageAtmosphere'
import FindUsSection from '../sections/FindUsSection'
import InstagramFeed from '../components/InstagramFeed'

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
    <div className="relative min-h-screen pb-20 overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FFF8EE] to-[#EBF3FF] dark:from-[#070d1e] dark:via-[#091126] dark:to-[#0d1733] hb-decor-stage">
      <PageAtmosphere variant="location" />

      <div className="relative z-10">
        <PageHeader
          badge="Dessert Shop in Mogappair East"
          title="Find Us in Mogappair East"
          subtitle="Visit Happy Beginning at Block 10, Pari Salai, Mogappair East, Chennai 600037, near 7H bus depot, opposite A2B."
          breadcrumbs={[{ label: 'Find Us / Location' }]}
        />

        <div>
          <FindUsSection hideHeader={true} />
        </div>

        {/* Live Instagram Showcase from @happybeginning_ */}
        <div className="mt-2 sm:mt-6">
          <InstagramFeed />
        </div>
      </div>
    </div>
  )
}
