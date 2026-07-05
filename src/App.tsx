import { useEffect, useRef, useState } from 'react'
import { Mountain, Compass, Clock, Snowflake } from 'lucide-react'
import Nav from './Nav'
import RevealLayer from './RevealLayer'
import Reveal from './Reveal'
import iceBase from './assets/ice-base.png'
import iceReveal from './assets/ice-reveal.png'
import rockBase from './assets/rock-base.png'
import rockReveal from './assets/rock-reveal.png'

const BG_IMAGE_1 = iceBase
const BG_IMAGE_2 = iceReveal

const FEATURES = [
  {
    icon: Mountain,
    title: 'Living Formations',
    desc: 'Explore rock, ice, and mineral bodies rendered from real geological data.',
  },
  {
    icon: Clock,
    title: 'Deep Time',
    desc: 'Scrub through millions of years of stratification in a single gesture.',
  },
  {
    icon: Compass,
    title: 'Guided Expeditions',
    desc: 'Field guides walk you through every layer, fault line, and fossil bed.',
  },
  {
    icon: Snowflake,
    title: 'Every Climate',
    desc: 'From glacial cores to volcanic basalt, trace how environment shapes stone.',
  },
]

const GALLERY = [
  { image: iceBase, label: 'Glacial Core' },
  { image: rockBase, label: 'Basalt Cliff' },
  { image: rockReveal, label: 'Reclaimed Stone' },
]

function App() {
  const mouse = useRef({ x: -999, y: -999 })
  const smooth = useRef({ x: -999, y: -999 })
  const rafRef = useRef<number>(0)
  const [cursorPos, setCursorPos] = useState({ x: -999, y: -999 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY
    }
    window.addEventListener('mousemove', handleMouseMove)

    const loop = () => {
      smooth.current.x += (mouse.current.x - smooth.current.x) * 0.1
      smooth.current.y += (mouse.current.y - smooth.current.y) * 0.1
      setCursorPos((prev) =>
        prev.x === smooth.current.x && prev.y === smooth.current.y
          ? prev
          : { x: smooth.current.x, y: smooth.current.y }
      )
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <div
      className="min-h-screen bg-white tracking-[-0.02em]"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <Nav />

      <section
        className="relative w-full overflow-hidden h-screen bg-black"
        style={{ height: '100dvh' }}
      >
        <div
          className="absolute inset-0 bg-center bg-cover bg-no-repeat z-10 hero-zoom"
          style={{ backgroundImage: `url(${BG_IMAGE_1})` }}
        />

        <RevealLayer image={BG_IMAGE_2} cursorX={cursorPos.x} cursorY={cursorPos.y} />

        <div className="absolute top-[14%] left-0 right-0 z-50 flex flex-col items-center text-center px-5 pointer-events-none">
          <h1 className="text-white leading-[0.95]">
            <span
              className="hero-anim hero-reveal block font-playfair italic font-normal text-5xl sm:text-7xl md:text-8xl"
              style={{ letterSpacing: '-0.05em', animationDelay: '0.25s' }}
            >
              Layers hold
            </span>
            <span
              className="hero-anim hero-reveal block font-normal text-5xl sm:text-7xl md:text-8xl -mt-1"
              style={{ letterSpacing: '-0.08em', animationDelay: '0.42s' }}
            >
              tales of time
            </span>
          </h1>
        </div>

        <div
          className="hero-anim hero-fade hidden sm:block absolute bottom-14 left-10 md:left-14 max-w-[260px] z-50"
          style={{ animationDelay: '0.7s' }}
        >
          <p className="text-sm text-white/80 leading-relaxed">
            Every layer of sediment records a chapter of our planet, from ancient
            seabeds to drifting ash, layered across millions of years beneath us.
          </p>
        </div>

        <div
          className="hero-anim hero-fade absolute bottom-10 sm:bottom-24 left-5 right-5 sm:left-auto sm:right-10 md:right-14 max-w-full sm:max-w-[260px] flex flex-col items-start gap-4 sm:gap-5 z-50"
          style={{ animationDelay: '0.85s' }}
        >
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
            Our interactive maps let you peel back the crust to trace how stones,
            fossils, and deep time combine to shape the ground beneath your feet.
          </p>
          <button className="bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-7 py-3 rounded-full transition-all hover:scale-[1.03] active:scale-95 hover:shadow-lg hover:shadow-[#e8702a]/30">
            Start Digging
          </button>
        </div>
      </section>

      <section className="relative bg-[#0a0a0c] py-24 sm:py-32 px-5 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#e8702a]/10 blur-3xl pointer-events-none" />

        <Reveal className="max-w-2xl mx-auto text-center mb-16 relative">
          <h2 className="text-white text-3xl sm:text-5xl font-playfair italic mb-4">
            Frozen in <span className="shimmer-text">motion</span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base leading-relaxed">
            Every formation tells a story of pressure, time, and temperature.
            Lithos brings that story to life beneath your fingertips.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto relative">
          {FEATURES.map(({ icon: Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 120}>
              <div className="h-full bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-white/20 transition-colors">
                <div className="w-11 h-11 rounded-full bg-[#e8702a]/15 flex items-center justify-center mb-5">
                  <Icon size={20} className="text-[#e8702a]" />
                </div>
                <h3 className="text-white font-semibold mb-2">{title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative bg-black py-24 sm:py-32 px-5">
        <Reveal className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="text-white text-3xl sm:text-5xl font-playfair italic mb-4">
            The <span className="shimmer-text">collection</span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base leading-relaxed">
            A handful of specimens pulled from the field, rendered true to form.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {GALLERY.map(({ image, label }, i) => (
            <Reveal key={label} delay={i * 150}>
              <div className="group relative rounded-2xl overflow-hidden bg-white/5 border border-white/10 aspect-[4/5]">
                <div
                  className={`float-anim absolute inset-0 bg-center bg-contain bg-no-repeat transition-transform duration-700 group-hover:scale-110`}
                  style={{ backgroundImage: `url(${image})`, animationDelay: `${i * 0.7}s` }}
                />
                <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 to-transparent">
                  <p className="text-white text-sm font-medium">{label}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative bg-[#0a0a0c] py-24 sm:py-32 px-5 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-[#e8702a]/5 to-black/0 pointer-events-none" />
        <Reveal className="relative max-w-xl mx-auto">
          <h2 className="text-white text-3xl sm:text-5xl font-playfair italic mb-5">
            Start your <span className="shimmer-text">dig</span> today
          </h2>
          <p className="text-white/60 text-sm sm:text-base leading-relaxed mb-8">
            Join thousands of explorers uncovering the planet's hidden layers,
            one formation at a time.
          </p>
          <button className="bg-[#e8702a] hover:bg-[#d2611f] text-white text-sm font-medium px-8 py-3.5 rounded-full transition-all hover:scale-[1.03] active:scale-95 hover:shadow-lg hover:shadow-[#e8702a]/30">
            Start Digging
          </button>
        </Reveal>
      </section>

      <footer className="bg-black border-t border-white/10 py-10 px-5">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <svg width="22" height="22" viewBox="0 0 256 256" fill="#ffffff">
              <path d="M 256 256 L 128 256 L 0 128 L 128 128 Z M 256 128 L 128 128 L 0 0 L 128 0 Z" />
            </svg>
            <span className="text-white text-xl font-playfair italic">Lithos</span>
          </div>
          <p className="text-white/40 text-xs">© 2026 Lithos. All layers reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
