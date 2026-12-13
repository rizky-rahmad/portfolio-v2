import type { MetadataRoute } from 'next'

const BASE_URL = 'https://rizky-portfolio.pages.dev'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/demos', '/demos/nerve-systems', '/demos/channelflow', '/demos/peopleos', '/demos/unicorn-cms']
  const lastModified = new Date()
  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : 0.7,
  }))
}
