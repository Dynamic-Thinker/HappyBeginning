import { useEffect } from 'react'
import { FAQ_LIST, ALL_MENU_ITEMS, BOWL_CAKE_ITEMS, TRUFFLE_DELIGHT_ITEMS, WAFFLE_ITEMS, CHOCO_LABAN_ITEMS, STICK_WAFFLE_ITEMS, MINI_PANCAKE_ITEMS } from '../data/happyBeginningData'

export default function StructuredData() {
  useEffect(() => {
    // 1. CafeOrCoffeeShop / LocalBusiness Schema (Exact Schema from PDF Section 5)
    const cafeSchema = {
      '@context': 'https://schema.org',
      '@type': 'CafeOrCoffeeShop',
      name: 'Happy Beginning',
      slogan: 'A Sweet Start to Every Moment',
      description: 'Dessert shop in Mogappair East, Chennai, serving bowl cakes, waffles, Truffle Delight brownie cups, Choco Laban bowls, mini pancakes, shakes and mojitos.',
      url: 'https://happybeginningdesserts.in/',
      telephone: '+91 90804 88727',
      servesCuisine: ['Desserts', 'Waffles', 'Cakes'],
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
        latitude: '13.080783923981228',
        longitude: '80.18118416739897',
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
      hasMenu: 'https://happybeginningdesserts.in/menu/',
      founder: [
        { '@type': 'Person', name: 'Ambika' },
        { '@type': 'Person', name: 'Hari Haran' },
      ],
      sameAs: [
        'https://www.instagram.com/happybeginning_',
        'https://www.zomato.com/chennai/happy-beginning-mogappair',
        'https://www.swiggy.com/restaurants/chennai/mogappair/happy-beggining-1365735/dineout',
        '[GOOGLE BUSINESS PROFILE URL]',
      ],
    }

    // 2. FAQPage Schema (AEO direct answers)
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

    // 3. Granular Menu Schema (Categorized with in-store pricing)
    const menuSchema = {
      '@context': 'https://schema.org',
      '@type': 'Menu',
      name: 'Happy Beginning Menu',
      url: 'https://happybeginningdesserts.in/menu/',
      inLanguage: 'en',
      hasMenuSection: [
        {
          '@type': 'MenuSection',
          name: 'Layered Bowl Cakes',
          description: 'Generous 500ml layered dessert of soft cake, fresh cream, and premium chocolate toppings eaten with a spoon.',
          hasMenuItem: BOWL_CAKE_ITEMS.map((item) => ({
            '@type': 'MenuItem',
            name: item.name,
            description: item.description,
            offers: {
              '@type': 'Offer',
              price: item.price,
              priceCurrency: 'INR',
            },
          })),
        },
        {
          '@type': 'MenuSection',
          name: 'Truffle Delight Brownie Cups',
          description: 'Rich, chocolatey brownie dessert cups layered with Belgian chocolate, Nutella, Biscoff and toppings.',
          hasMenuItem: TRUFFLE_DELIGHT_ITEMS.map((item) => ({
            '@type': 'MenuItem',
            name: item.name,
            description: item.description,
            offers: {
              '@type': 'Offer',
              price: item.price,
              priceCurrency: 'INR',
            },
          })),
        },
        {
          '@type': 'MenuSection',
          name: 'Loaded Belgian Waffles',
          description: 'Freshly baked golden Belgian waffles loaded with premium chocolate, Nutella, Biscoff, and pistachio.',
          hasMenuItem: WAFFLE_ITEMS.map((item) => ({
            '@type': 'MenuItem',
            name: item.name,
            description: item.description,
            offers: {
              '@type': 'Offer',
              price: item.price,
              priceCurrency: 'INR',
            },
          })),
        },
        {
          '@type': 'MenuSection',
          name: 'Choco Laban Dessert Bowls',
          description: 'Signature creamy dessert bowls layering cake, silky cream, melted chocolate, and golden crunchy kunafa.',
          hasMenuItem: CHOCO_LABAN_ITEMS.map((item) => ({
            '@type': 'MenuItem',
            name: item.name,
            description: item.description,
            offers: {
              '@type': 'Offer',
              price: item.price,
              priceCurrency: 'INR',
            },
          })),
        },
        {
          '@type': 'MenuSection',
          name: 'Stick Waffles',
          description: 'Easy-to-carry single waffles on a stick with luscious chocolate drizzles.',
          hasMenuItem: STICK_WAFFLE_ITEMS.map((item) => ({
            '@type': 'MenuItem',
            name: item.name,
            description: item.description,
            offers: {
              '@type': 'Offer',
              price: item.price,
              priceCurrency: 'INR',
            },
          })),
        },
        {
          '@type': 'MenuSection',
          name: 'Mini Dutch Pancakes',
          description: 'Fluffy bite-sized Dutch mini pancakes in boxes of 8 or 12 with decadent chocolate drizzles.',
          hasMenuItem: MINI_PANCAKE_ITEMS.map((item) => ({
            '@type': 'MenuItem',
            name: item.name,
            description: item.description,
            offers: {
              '@type': 'Offer',
              price: item.price,
              priceCurrency: 'INR',
            },
          })),
        },
      ],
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

    // 4. BreadcrumbList Schema based on current route
    const path = window.location.pathname
    const pathParts = path.split('/').filter(Boolean)
    const breadcrumbItems = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://happybeginningdesserts.in/',
      },
    ]

    pathParts.forEach((part, index) => {
      const formattedName = part
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ')
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: index + 2,
        name: formattedName,
        item: `https://happybeginningdesserts.in/${pathParts.slice(0, index + 1).join('/')}`,
      })
    })

    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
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
    injectJsonLd('schema-breadcrumb', breadcrumbSchema)

    return () => {
      document.getElementById('schema-cafe')?.remove()
      document.getElementById('schema-faq')?.remove()
      document.getElementById('schema-menu')?.remove()
      document.getElementById('schema-breadcrumb')?.remove()
    }
  }, [])

  return null
}
