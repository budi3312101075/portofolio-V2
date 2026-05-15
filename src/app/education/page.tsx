'use client'

import { useCallback, useState } from 'react'
import { motion } from 'framer-motion'
import { RiFileCopyLine } from 'react-icons/ri'
import { BiShow } from 'react-icons/bi'
import { IoLinkSharp } from 'react-icons/io5'
import TextSection from '@/components/common/TextSection'

interface ICertificate {
  title: string
  company: string
  type: string
  href: string
  image: string
}

const DUMMY_CERTIFICATES: ICertificate[] = [
  {
    title: 'React - The Complete Guide',
    company: 'Udemy',
    type: 'Online Course',
    href: 'https://udemy.com/certificate/react-complete',
    image: 'https://picsum.photos/seed/cert1/800/600',
  },
  {
    title: 'Next.js & React - The Complete Guide',
    company: 'Udemy',
    type: 'Online Course',
    href: 'https://udemy.com/certificate/nextjs-complete',
    image: 'https://picsum.photos/seed/cert2/800/600',
  },
  {
    title: 'TypeScript Masterclass',
    company: 'Zero To Mastery',
    type: 'Online Course',
    href: 'https://zerotomastery.io/certificate/typescript',
    image: 'https://picsum.photos/seed/cert3/800/600',
  },
  {
    title: 'Node.js Developer Course',
    company: 'Coursera',
    type: 'Professional Certificate',
    href: 'https://coursera.org/certificate/nodejs',
    image: 'https://picsum.photos/seed/cert4/800/600',
  },
  {
    title: 'AWS Cloud Practitioner',
    company: 'Amazon Web Services',
    type: 'Cloud Certificate',
    href: 'https://aws.amazon.com/certificate/cloud-practitioner',
    image: 'https://picsum.photos/seed/cert5/800/600',
  },
  {
    title: 'Frontend Development Libraries',
    company: 'freeCodeCamp',
    type: 'Certification',
    href: 'https://freecodecamp.org/certification/frontend',
    image: 'https://picsum.photos/seed/cert6/800/600',
  },
  {
    title: 'Responsive Web Design',
    company: 'freeCodeCamp',
    type: 'Certification',
    href: 'https://freecodecamp.org/certification/responsive-web',
    image: 'https://picsum.photos/seed/cert7/800/600',
  },
  {
    title: 'JavaScript Algorithms and Data Structures',
    company: 'freeCodeCamp',
    type: 'Certification',
    href: 'https://freecodecamp.org/certification/js-algorithms',
    image: 'https://picsum.photos/seed/cert8/800/600',
  },
  {
    title: 'Docker & Kubernetes: The Practical Guide',
    company: 'Udemy',
    type: 'Online Course',
    href: 'https://udemy.com/certificate/docker-kubernetes',
    image: 'https://picsum.photos/seed/cert9/800/600',
  },
  {
    title: 'Git & GitHub Bootcamp',
    company: 'Udemy',
    type: 'Online Course',
    href: 'https://udemy.com/certificate/git-github',
    image: 'https://picsum.photos/seed/cert10/800/600',
  },
  {
    title: 'Bachelor of Computer Science',
    company: 'Universitas Indonesia',
    type: 'Degree',
    href: 'https://ui.ac.id',
    image: 'https://picsum.photos/seed/cert11/800/600',
  },
  {
    title: 'Full Stack Web Development',
    company: 'Dicoding Indonesia',
    type: 'Bootcamp',
    href: 'https://dicoding.com/certificate/fullstack',
    image: 'https://picsum.photos/seed/cert12/800/600',
  },
]

const TYPE_COLORS: Record<string, string> = {
  'Online Course': 'bg-blue-100 text-blue-800',
  'Professional Certificate': 'bg-purple-100 text-purple-800',
  'Cloud Certificate': 'bg-orange-100 text-orange-800',
  Certification: 'bg-green-100 text-green-800',
  Degree: 'bg-yellow-100 text-yellow-800',
  Bootcamp: 'bg-pink-100 text-pink-800',
}

export default function Education() {
  const [currentImage, setCurrentImage] = useState(0)
  const [isViewerOpen, setIsViewerOpen] = useState(false)
  const [copied, setCopied] = useState<number | null>(null)

  const openImageViewer = useCallback((index: number) => {
    setCurrentImage(index)
    setIsViewerOpen(true)
  }, [])

  const closeImageViewer = () => {
    setCurrentImage(0)
    setIsViewerOpen(false)
  }

  const handleClipboard = (href: string, index: number) => {
    navigator.clipboard.writeText(href)
    setCopied(index)
    setTimeout(() => setCopied(null), 1500)
  }

  const handleLink = (href: string) => {
    window.open(href, '_blank')
  }

  return (
    <div className="xl:px-40 2xl:px-64">
      <TextSection
        icon="🎓"
        text="My Education"
        classNames="mb-10 text-center"
      />

      <div className="flex flex-wrap items-stretch justify-center gap-5">
        {DUMMY_CERTIFICATES.map((cert, index) => (
          <motion.div
            key={index}
            whileInView={{ opacity: 1, scale: 1 }}
            initial={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3, delay: index * 0.04 }}
            viewport={{ once: true }}
            className="
              dark:bg-zinc-900 dark:border-zinc-700 flex h-44 w-full max-w-[288px]
              flex-col justify-between rounded-xl border-2 border-black-primary
              bg-white p-4 shadow-button-card
              transition-all duration-200
              hover:scale-[1.03] hover:shadow-lg
              xl:w-72
            "
          >
            {/* Top: title + company */}
            <div className="flex flex-col gap-0.5">
              <h3
                className="line-clamp-2 text-base font-bold leading-snug text-black-primary dark:text-white"
                title={cert.title}
              >
                {cert.title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {cert.company}
              </p>
            </div>

            {/* Bottom: badge + actions */}
            <div className="flex items-center justify-between gap-2">
              <span
                className={`rounded-lg px-2 py-1 text-xs font-semibold ${TYPE_COLORS[cert.type] ?? 'bg-gray-100 text-gray-700'}`}
              >
                {cert.type}
              </span>

              <div className="flex gap-2">
                <button
                  title="Preview certificate"
                  onClick={() => openImageViewer(index)}
                  className="rounded-full border-2 border-black-primary bg-yellow-primary p-2 text-black-primary transition hover:bg-orange-primary"
                >
                  <BiShow size={16} />
                </button>
                <button
                  title={copied === index ? 'Copied!' : 'Copy link'}
                  onClick={() => handleClipboard(cert.href, index)}
                  className="rounded-full border-2 border-black-primary bg-yellow-primary p-2 text-black-primary transition hover:bg-orange-primary"
                >
                  <RiFileCopyLine size={16} />
                </button>
                <button
                  title="Open link"
                  onClick={() => handleLink(cert.href)}
                  className="rounded-full border-2 border-black-primary bg-yellow-primary p-2 text-black-primary transition hover:bg-orange-primary"
                >
                  <IoLinkSharp size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightweight image viewer modal */}
      {isViewerOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-4"
          onClick={closeImageViewer}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={closeImageViewer}
              className="absolute -top-10 right-0 text-3xl font-bold text-white hover:text-yellow-primary"
            >
              ✕
            </button>

            {/* Prev / Next */}
            <button
              onClick={() =>
                setCurrentImage((prev) =>
                  prev === 0 ? DUMMY_CERTIFICATES.length - 1 : prev - 1,
                )
              }
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border-2 border-black-primary bg-yellow-primary px-3 py-1 text-lg font-bold hover:bg-orange-primary"
            >
              ‹
            </button>
            <button
              onClick={() =>
                setCurrentImage((prev) =>
                  prev === DUMMY_CERTIFICATES.length - 1 ? 0 : prev + 1,
                )
              }
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border-2 border-black-primary bg-yellow-primary px-3 py-1 text-lg font-bold hover:bg-orange-primary"
            >
              ›
            </button>

            {/* Image */}
            <img
              src={DUMMY_CERTIFICATES[currentImage].image}
              alt={DUMMY_CERTIFICATES[currentImage].title}
              className="max-h-[80vh] w-full rounded-xl object-contain"
            />

            {/* Caption */}
            <div className="mt-3 text-center text-sm font-medium text-white">
              {DUMMY_CERTIFICATES[currentImage].title} —{' '}
              {DUMMY_CERTIFICATES[currentImage].company}
              <span className="ml-2 text-white/50">
                ({currentImage + 1} / {DUMMY_CERTIFICATES.length})
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
