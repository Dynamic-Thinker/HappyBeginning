import { Mascot } from './page-mascot'

export default function MascotWidget() {
  return (
    <div className="hidden md:block fixed bottom-6 right-6 z-50">
      <Mascot
        directions="/mascots/chef-directions.webp"
        reactions="/mascots/chef-reactions.webp"
        size={140}
        label="Happy Beginning chef mascot"
      />
    </div>
  )
}
