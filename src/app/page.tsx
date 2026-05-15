'use client'

import { TypeAnimation } from 'react-type-animation'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import ScrambleText from '@/components/common/ScrambleText'
import { useRef } from 'react'
import { animatePageOut } from '@/utils/animation/animatePage'
import About from './about/page'
import Lanyard from '@/components/common/Lanyard'
import Education from './education/page'
import Project from './project/page'
import Resume from './resume/page'
import Contact from './contact/page'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Home() {
  const router = useRouter()
  const constraintsRef = useRef(null)

  return (
    <>
      <section
        className="relative flex min-h-screen w-screen flex-col items-center justify-center gap-12 overflow-hidden px-6 py-20 sm:px-10 lg:-mt-40 lg:flex-row lg:justify-between lg:gap-8 lg:px-20 xl:px-32"
        ref={constraintsRef}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-4 text-center lg:items-start lg:text-left"
        >
          <motion.div variants={itemVariants}>
            <ScrambleText>Budi Prayoga</ScrambleText>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex items-center gap-2"
          >
            <h2 className="text-2xl font-bold dark:text-white md:text-4xl">
              Hi, Folks
            </h2>
            <span className="inline-block h-8 w-8 md:h-10 md:w-10">
              <Image
                src="/wave.gif"
                alt="wave"
                width={40}
                height={40}
                className="object-contain"
              />
            </span>
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="text-xl font-bold dark:text-white md:text-3xl"
          >
            I&apos;m{' '}
            <TypeAnimation
              sequence={[
                'Junior Web Developer',
                5000,
                'Fullstack Developer',
                5000,
              ]}
              wrapper="span"
              speed={40}
              cursor
              repeat={Infinity}
              style={{ display: 'inline-block' }}
              className="text-orange-primary"
            />
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="max-w-md text-sm leading-relaxed dark:text-white/80 md:text-base"
          >
            I&apos;m a <strong>Fullstack Developer</strong> from Indonesia with
            a strong understanding of programming languages and hands-on
            experience building <strong>Web Developer</strong> projects.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-2 flex flex-wrap justify-center gap-3 lg:justify-start"
          >
            <button
              onClick={() => animatePageOut('/resume', router)}
              className="
                flex items-center gap-2 rounded-xl border-2 border-black-primary
                bg-yellow-primary px-4 py-2.5 text-sm font-semibold
                shadow-button shadow-black-primary
                transition-all duration-150
                hover:scale-[1.02] hover:bg-orange-primary
                active:scale-[0.98]
                md:px-5 md:py-3 md:text-base
              "
            >
              <ResumeIcon />
              My Resume
            </button>

            <button
              onClick={() => animatePageOut('/about', router)}
              className="
                flex items-center gap-2 rounded-xl border-2 border-black-primary
                bg-white px-4 py-2.5 text-sm font-semibold
                shadow-button shadow-black-primary
                transition-all duration-150
                hover:scale-[1.02] hover:bg-blue-gray-50/20
                active:scale-[0.98]
                dark:bg-transparent dark:text-white dark:hover:bg-white/10
                md:px-5 md:py-3 md:text-base
              "
            >
              <RocketIcon />
              See More About Me
            </button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.6, ease: [0, 0.71, 0.2, 1.01] }}
          className="
            flex w-full items-center justify-center
            sm:w-2/3
            lg:min-h-[480px] lg:w-[45%]
          "
        >
          <Lanyard position={[0, 0, 15]} gravity={[0, -40, 0]} />
        </motion.div>
      </section>

      <About />
      <div className="pt-24">
        <Education />
      </div>
      <div className="pt-24">
        <Project />
      </div>
      <div className="pt-24">
        <Resume />
      </div>
      <div className="pt-24">
        <Contact />
      </div>
    </>
  )
}

function ResumeIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5 flex-shrink-0 fill-black-primary"
      viewBox="0 0 448 512"
    >
      <path d="M96 0C43 0 0 43 0 96V416c0 53 43 96 96 96H384h32c17.7 0 32-14.3 32-32s-14.3-32-32-32V384c17.7 0 32-14.3 32-32V32c0-17.7-14.3-32-32-32H384 96zm0 384H352v64H96c-17.7 0-32-14.3-32-32s14.3-32 32-32zm32-240c0-8.8 7.2-16 16-16H336c8.8 0 16 7.2 16 16s-7.2 16-16 16H144c-8.8 0-16-7.2-16-16zm16 48H336c8.8 0 16 7.2 16 16s-7.2 16-16 16H144c-8.8 0-16-7.2-16-16s7.2-16 16-16z" />
    </svg>
  )
}

function RocketIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-5 w-5 flex-shrink-0 fill-black-primary dark:fill-white"
      viewBox="0 0 512 512"
    >
      <path d="M156.6 384.9L125.7 354c-8.5-8.5-11.5-20.8-7.7-32.2c3-8.9 7-20.5 11.8-33.8L24 288c-8.6 0-16.6-4.6-20.9-12.1s-4.2-16.7 .2-24.1l52.5-88.5c13-21.9 36.5-35.3 61.9-35.3l82.3 0c2.4-4 4.8-7.7 7.2-11.3C289.1-4.1 411.1-8.1 483.9 5.3c11.6 2.1 20.6 11.2 22.8 22.8c13.4 72.9 9.3 194.8-111.4 276.7c-3.5 2.4-7.3 4.8-11.3 7.2v82.3c0 25.4-13.4 49-35.3 61.9l-88.5 52.5c-7.4 4.4-16.6 4.5-24.1 .2s-12.1-12.2-12.1-20.9V380.8c-14.1 4.9-26.4 8.9-35.7 11.9c-11.2 3.6-23.4 .5-31.8-7.8zM384 168a40 40 0 1 0 0-80 40 40 0 1 0 0 80z" />
    </svg>
  )
}
