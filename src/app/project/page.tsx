'use client'

import ProjectCard from '@/components/common/ProjectCard'
import TextSection from '@/components/common/TextSection'
import { GithubStats } from '@/components/common/GithubStats'
import { useState } from 'react'
import { IProject } from '@/utils/interface/Project'

const DUMMY_PROJECTS: IProject[] = [
  {
    title: 'Portfolio Website',
    description:
      'Personal portfolio built with Next.js, Tailwind CSS, and Framer Motion. Features dark mode, animations, and responsive layout.',
    type: 'web',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    github: 'https://github.com/budiprayoga/portfolio',
    demo: 'https://budiprayoga.dev',
    image:
      'https://static.vecteezy.com/system/resources/previews/000/397/015/original/modern-company-logo-design-vector.jpg',
  },
  {
    title: 'E-Commerce Platform',
    description:
      'Full-featured online store with cart, checkout, and Stripe payment integration.',
    type: 'web',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    github: 'https://github.com/budiprayoga/ecommerce',
    demo: 'https://shop.budiprayoga.dev',
    image:
      'https://static.vecteezy.com/system/resources/previews/000/397/015/original/modern-company-logo-design-vector.jpg',
  },
  {
    title: 'Task Management App',
    description:
      'Kanban-style task manager with drag & drop, labels, and team collaboration features.',
    type: 'web',
    tech: ['Next.js', 'Prisma', 'PostgreSQL', 'Zustand'],
    github: 'https://github.com/budiprayoga/taskmanager',
    demo: 'https://tasks.budiprayoga.dev',
    image:
      'https://static.vecteezy.com/system/resources/previews/000/397/015/original/modern-company-logo-design-vector.jpg',
  },
  {
    title: 'Weather App',
    description:
      'Real-time weather forecast app using OpenWeather API with location detection.',
    type: 'web',
    tech: ['React', 'OpenWeather API', 'Tailwind CSS'],
    github: 'https://github.com/budiprayoga/weather',
    demo: 'https://weather.budiprayoga.dev',
    image:
      'https://static.vecteezy.com/system/resources/previews/000/397/015/original/modern-company-logo-design-vector.jpg',
  },
  {
    title: 'Finance Tracker Mobile',
    description:
      'Cross-platform mobile app to track income and expenses with charts and analytics.',
    type: 'mobile',
    tech: ['Flutter', 'Dart', 'Firebase'],
    github: 'https://github.com/budiprayoga/finance-tracker',
    demo: '',
    image:
      'https://static.vecteezy.com/system/resources/previews/000/397/015/original/modern-company-logo-design-vector.jpg',
  },
  {
    title: 'Fitness Companion',
    description:
      'Mobile workout tracker with exercise library, progress charts, and daily reminders.',
    type: 'mobile',
    tech: ['React Native', 'Expo', 'SQLite'],
    github: 'https://github.com/budiprayoga/fitness',
    demo: '',
    image:
      'https://static.vecteezy.com/system/resources/previews/000/397/015/original/modern-company-logo-design-vector.jpg',
  },
  {
    title: 'Chat App',
    description:
      'Real-time messaging app with rooms, push notifications, and media sharing.',
    type: 'mobile',
    tech: ['Flutter', 'Socket.io', 'Node.js'],
    github: 'https://github.com/budiprayoga/chatapp',
    demo: '',
    image:
      'https://static.vecteezy.com/system/resources/previews/000/397/015/original/modern-company-logo-design-vector.jpg',
  },
  {
    title: 'REST API - Blog Platform',
    description:
      'RESTful API for a blog platform with authentication, CRUD posts, comments, and roles.',
    type: 'api',
    tech: ['Express.js', 'PostgreSQL', 'JWT', 'Swagger'],
    github: 'https://github.com/budiprayoga/blog-api',
    demo: 'https://api.budiprayoga.dev/docs',
    image:
      'https://static.vecteezy.com/system/resources/previews/000/397/015/original/modern-company-logo-design-vector.jpg',
  },
  {
    title: 'REST API - Auth Service',
    description:
      'Microservice for authentication: register, login, OAuth2, refresh tokens, and rate limiting.',
    type: 'api',
    tech: ['NestJS', 'Redis', 'MySQL', 'Passport.js'],
    github: 'https://github.com/budiprayoga/auth-service',
    demo: '',
    image:
      'https://static.vecteezy.com/system/resources/previews/000/397/015/original/modern-company-logo-design-vector.jpg',
  },
  {
    title: 'GraphQL API - Store',
    description:
      'GraphQL API for product catalog, inventory management, and order processing.',
    type: 'api',
    tech: ['GraphQL', 'Apollo Server', 'Prisma', 'PostgreSQL'],
    github: 'https://github.com/budiprayoga/store-api',
    demo: '',
    image:
      'https://static.vecteezy.com/system/resources/previews/000/397/015/original/modern-company-logo-design-vector.jpg',
  },
  {
    title: 'Real Estate Listing',
    description:
      'Property listing web app with map integration, advanced filters, and virtual tours.',
    type: 'web',
    tech: ['Next.js', 'Mapbox', 'Supabase', 'Tailwind CSS'],
    github: 'https://github.com/budiprayoga/realestate',
    demo: 'https://realestate.budiprayoga.dev',
    image:
      'https://static.vecteezy.com/system/resources/previews/000/397/015/original/modern-company-logo-design-vector.jpg',
  },
  {
    title: 'Recipe Finder',
    description:
      'Discover recipes by ingredients with nutrition info and step-by-step instructions.',
    type: 'web',
    tech: ['React', 'Spoonacular API', 'Tailwind CSS'],
    github: 'https://github.com/budiprayoga/recipe-finder',
    demo: 'https://recipes.budiprayoga.dev',
    image:
      'https://static.vecteezy.com/system/resources/previews/000/397/015/original/modern-company-logo-design-vector.jpg',
  },
]

type FilterType = 'all' | 'web' | 'mobile' | 'api'

const FILTERS: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Web', value: 'web' },
  { label: 'Mobile', value: 'mobile' },
  { label: 'Api', value: 'api' },
]

function getCount(data: IProject[], filter: FilterType): number {
  if (filter === 'all') return data.length
  if (filter === 'mobile')
    return data.filter((p) =>
      ['android', 'ios', 'flutter', 'mobile'].includes(p.type),
    ).length
  return data.filter((p) => p.type === filter).length
}

function applyFilter(data: IProject[], filter: FilterType): IProject[] {
  if (filter === 'all') return [...data].reverse()
  if (filter === 'mobile')
    return [...data]
      .reverse()
      .filter((p) => ['android', 'ios', 'flutter', 'mobile'].includes(p.type))
  return [...data].reverse().filter((p) => p.type === filter)
}

export default function Project() {
  const [filter, setFilter] = useState<FilterType>('all')

  const filtered = applyFilter(DUMMY_PROJECTS, filter)

  return (
    <div>
      <TextSection icon="⚒️" text="it's My Projects." />

      {/* GitHub Stats */}
      <div className="my-10 hidden justify-center md:flex">
        <GithubStats />
      </div>

      {/* Filter tabs */}
      <div className="my-4 flex justify-center gap-6 font-semibold text-[#616D8A] dark:text-white md:gap-8">
        {FILTERS.map(({ label, value }) => (
          <button
            key={value}
            onClick={() => setFilter(value)}
            className="group relative flex flex-col items-start justify-center pb-1"
          >
            <span
              className={`absolute bottom-0 h-1 rounded-md bg-orange-primary transition-all duration-300 ease-in-out group-hover:w-full ${
                filter === value ? 'w-full' : 'w-0'
              }`}
            />
            <span>
              {label}{' '}
              {filter === value && (
                <span className="text-sm font-normal opacity-60">
                  ({getCount(DUMMY_PROJECTS, value)})
                </span>
              )}
            </span>
          </button>
        ))}
      </div>

      {/* Project grid */}
      <div className="mb-6 mt-6 flex w-full flex-wrap justify-center gap-4 lg:gap-6">
        {filtered.map((item, index) => (
          <ProjectCard {...item} key={`${item.title}-${index}`} />
        ))}
        {filtered.length === 0 && (
          <p className="py-10 text-center text-gray-400">
            No projects found for this filter.
          </p>
        )}
      </div>
    </div>
  )
}
