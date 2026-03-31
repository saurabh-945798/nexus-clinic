import { useEffect } from 'react'
import { clinicInfo } from '../data/clinic'

const ensureMeta = (selector, attributes) => {
  let element = document.head.querySelector(selector)

  if (!element) {
    element = document.createElement('meta')
    document.head.appendChild(element)
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value)
  })

  return element
}

const ensureLink = (selector, attributes) => {
  let element = document.head.querySelector(selector)

  if (!element) {
    element = document.createElement('link')
    document.head.appendChild(element)
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value)
  })

  return element
}

const Seo = ({ title, description, path = '/', schema = [], robots = 'index,follow' }) => {
  useEffect(() => {
    document.title = title

    ensureMeta('meta[name="description"]', {
      name: 'description',
      content: description,
    })

    ensureMeta('meta[property="og:title"]', {
      property: 'og:title',
      content: title,
    })

    ensureMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: description,
    })

    ensureMeta('meta[property="og:type"]', {
      property: 'og:type',
      content: 'website',
    })

    ensureMeta('meta[property="og:url"]', {
      property: 'og:url',
      content: `${clinicInfo.siteUrl.replace(/\/$/, '')}${path}`,
    })

    ensureMeta('meta[name="twitter:card"]', {
      name: 'twitter:card',
      content: 'summary_large_image',
    })

    ensureMeta('meta[name="twitter:title"]', {
      name: 'twitter:title',
      content: title,
    })

    ensureMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: description,
    })

    ensureMeta('meta[name="robots"]', {
      name: 'robots',
      content: robots,
    })

    ensureLink('link[rel="canonical"]', {
      rel: 'canonical',
      href: `${clinicInfo.siteUrl.replace(/\/$/, '')}${path}`,
    })

    const scriptId = 'page-schema'
    const existingScript = document.getElementById(scriptId)

    if (existingScript) {
      existingScript.remove()
    }

    if (schema.length > 0) {
      const script = document.createElement('script')
      script.id = scriptId
      script.type = 'application/ld+json'
      script.text = JSON.stringify(schema)
      document.head.appendChild(script)
    }

    return () => {
      const currentScript = document.getElementById(scriptId)

      if (currentScript) {
        currentScript.remove()
      }
    }
  }, [description, path, robots, schema, title])

  return null
}

export default Seo
