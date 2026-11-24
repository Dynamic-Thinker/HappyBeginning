import { Mascot } from './page-mascot'

export default function MascotWidget() {
  return (
    <div className="hidden md:block fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-30 pointer-events-auto">
      <Mascot
        directions="/mascots/chef-directions.webp"
        reactions="/mascots/chef-reactions.webp"
        size={140}
        label="Happy Beginning chef mascot"
      />
    </div>
  )
}
