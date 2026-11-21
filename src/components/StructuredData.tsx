import { useEffect } from 'react'
import { SHOP_INFO, FAQ_LIST, ALL_MENU_ITEMS } from '../data/happyBeginningData'

export default function StructuredData() {
  useEffect(() => {
    // 1. Cafe / LocalBusiness Schema
    const cafeSchema = {
      '@context': 'https://schema.org',
      '@type': 'CafeOrCoffeeShop',
      name: SHOP_INFO.name,
      legalName: SHOP_INFO.legalName,
      slogan: SHOP_INFO.tagline,
      description: SHOP_INFO.description,
      url: window.location.origin,
      telephone: SHOP_INFO.phonePrimary,
      servesCuisine: ['Desserts', 'Waffles', 'Cakes', 'Kunafa', 'Laban'],
      priceRange: '₹49 - ₹299',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Block 10, Pari Salai, Mogappair East',
        addressLocality: 'Chennai',
        addressRegion: 'Tamil Nadu',
        postalCode: '600037',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: '13.0847',
        longitude: '80.1772',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '14:00',
          closes: '23:00',
        },
      ],
      hasMenu: `${window.location.origin}/#menu`,
      founder: [
        { '@type': 'Person', name: 'Ambika' },
        { '@type': 'Person', name: 'Hari Haran' },
      ],
      sameAs: [
        SHOP_INFO.instagramUrl,
        SHOP_INFO.zomatoUrl,
        SHOP_INFO.districtUrl,
        SHOP_INFO.googleMapsUrl,
      ],
    }

    // 2. FAQPage Schema
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ_LIST.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    }

    // 3. Menu Schema
    const menuSchema = {
      '@context': 'https://schema.org',
      '@type': 'Menu',
      name: 'Happy Beginning Menu',
      hasMenuItem: ALL_MENU_ITEMS.map((item) => ({
        '@type': 'MenuItem',
        name: item.name,
        description: item.description,
        offers: {
          '@type': 'Offer',
          price: item.price,
          priceCurrency: 'INR',
        },
      })),
    }

    // Inject scripts into document head
    const injectJsonLd = (id: string, data: object) => {
      let script = document.getElementById(id) as HTMLScriptElement | null
      if (!script) {
        script = document.createElement('script')
        script.id = id
        script.type = 'application/ld+json'
        document.head.appendChild(script)
      }
      script.text = JSON.stringify(data)
    }

    injectJsonLd('schema-cafe', cafeSchema)
    injectJsonLd('schema-faq', faqSchema)
    injectJsonLd('schema-menu', menuSchema)

    return () => {
      document.getElementById('schema-cafe')?.remove()
      document.getElementById('schema-faq')?.remove()
      document.getElementById('schema-menu')?.remove()
    }
  }, [])

  return null
}
