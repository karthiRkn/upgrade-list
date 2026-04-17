import { useEffect } from 'react'

export default function SEO({ 
  title = 'Upgrade — Professional UI/UX Design & Web Development Services',
  description = 'Transform your digital presence with expert UI/UX design, web development, logo design, and brand identity services. Based in Bangalore, serving clients worldwide.',
  keywords = 'UI/UX design, web design, logo design, brand identity, mobile app design, website development, graphic design',
  ogImage = '/og-image.jpg',
  url = 'https://upgrade-design.vercel.app/'
}) {
  useEffect(() => {
    // Update title
    document.title = title

    // Update meta tags
    const metaTags = {
      'description': description,
      'keywords': keywords,
      'og:title': title,
      'og:description': description,
      'og:image': ogImage,
      'og:url': url,
      'twitter:title': title,
      'twitter:description': description,
      'twitter:image': ogImage
    }

    Object.entries(metaTags).forEach(([name, content]) => {
      let meta = document.querySelector(`meta[name="${name}"]`) || 
                 document.querySelector(`meta[property="${name}"]`)
      
      if (meta) {
        meta.setAttribute('content', content)
      } else {
        meta = document.createElement('meta')
        if (name.startsWith('og:') || name.startsWith('twitter:')) {
          meta.setAttribute('property', name)
        } else {
          meta.setAttribute('name', name)
        }
        meta.setAttribute('content', content)
        document.head.appendChild(meta)
      }
    })

    // Update canonical URL
    let canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) {
      canonical.setAttribute('href', url)
    } else {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      canonical.setAttribute('href', url)
      document.head.appendChild(canonical)
    }
  }, [title, description, keywords, ogImage, url])

  return null
}
