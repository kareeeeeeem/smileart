import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode } from 'react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Check,
  Clock3,
  HeartPulse,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Phone,
  Plus,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
  Stethoscope,
  X,
} from 'lucide-react'

const PHONE_DISPLAY = '012 822 55378'
const PHONE_HREF = 'tel:+201282255378'
const MESSENGER = 'https://m.me/abdelmalakdental'
const WHATSAPP = `https://wa.me/201282255378?text=${encodeURIComponent('السلام عليكم، عايز أحجز موعد في مركز الدكتور/ مايكل عبدالملاك ذكي')}`
const MAP_QUERY = 'شارع سعد زغلول، برج العناني، بنها، مصر'
const MAPS = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`
const MAP_EMBED = `https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=16&hl=ar&output=embed`
const ADDRESS_LINE_1 = 'شارع سعد زغلول، برج العناني'
const ADDRESS_LINE_2 = 'فوق QNB — الدور الثالث، بنها'

const IMG = {
  doctor: './assets/images/doctor.jpg',
}

const DEV = {
  name: 'كريم عماد',
  title: 'Senior Flutter Mobile Developer · Full-Stack Developer',
  whatsapp: 'https://wa.me/201004632660',
}

const NAV = [
  { id: 'home', label: 'الرئيسية' },
  { id: 'about', label: 'عن الدكتور' },
  { id: 'services', label: 'الخدمات' },
  { id: 'why', label: 'ليه إحنا' },
  { id: 'voices', label: 'آراء' },
  { id: 'contact', label: 'الحجز' },
]

const AREAS = ['بنها', 'شبين الكوم', 'الزقازيق', 'شبرا الخيمة', 'طوخ']

const SERVICES = [
  { icon: Stethoscope, title: 'كشف وتشخيص', copy: 'نسمع شكواك، نبص على التفاصيل بهدوء، ونشرح الخيارات ببساطة من غير تعقيد.' },
  { icon: Sparkles, title: 'تنظيف وتلميع', copy: 'إزالة الجير والتصبغات السطحية، ونفس منعش يرجع للابتسامة لمعة وإحساس بالنظافة.' },
  { icon: Smile, title: 'حشو وترميم تجميلي', copy: 'ترميمات بلون السن لعلاج التسوس، بشكل طبيعي يحافظ على شكل الضرس ووظيفته.' },
  { icon: HeartPulse, title: 'علاج الجذور', copy: 'لما التسوس يوصل للعصب: شغل دقيق وهادئ لإنقاذ السن وتخفيف الألم.' },
  { icon: ShieldCheck, title: 'تركيبات وتيجان', copy: 'حلول دائمة تعيد الشكل والوظيفة، عشان تعض وتتكلم وتضحك بحرية تاني.' },
  { icon: Star, title: 'استشارة تجميلية', copy: 'نتكلم عن الابتسامة اللي نفسك فيها، ونحدد خطوات واقعية تناسب وقتك وميزانيتك.' },
]

const STEPS = [
  { num: '01', title: 'اتصال هادي', copy: 'احكي لنا باختصار إيه اللي مضايقك. هنرتب معاك ميعاد مناسب من غير استعجال.' },
  { num: '02', title: 'سماع وكشف', copy: 'في أول زيارة بنسمع الأول. بعدها كشف هادئ ودقيق، ومفيش استعجال على أي قرار.' },
  { num: '03', title: 'خطة واضحة', copy: 'بنشرح الخيارات، وليه كل خيار مناسب لك، وتكلفة كل خطوة قبل ما نبدأ.' },
  { num: '04', title: 'متابعة مطمئنة', copy: 'بعد الجلسة بنطمن عليك، ونفضل معاك خطوة بخطوة لحد ما تحس بالفرق.' },
]

const FAQS = [
  { q: 'إزاي أحجز موعد؟', a: 'اتصل على 012 822 55378 أو ابعت رسالة على Messenger، وهنرتب معاك الميعاد المناسب.' },
  { q: 'أول زيارة فيها إيه؟', a: 'سماع لشكواك، وكشف هادئ ووافي. وبعدها بنشرح الخيارات والخطوات قبل أي بداية، وبدون أي استعجال.' },
  { q: 'مواعيد العمل إيه؟', a: 'المواعيد بتختلف من يوم للتاني؛ اتصل بنا نتأكد معاك من أقرب ميعاد متاح قبل الزيارة.' },
  { q: 'العيادة فين بالظبط؟', a: 'شارع سعد زغلول، برج العناني، فوق QNB، الدور الثالث، بنها. قريبة من مناطق كتير، وهنوضح لك الطريق بالمكالمة.' },
  { q: 'هل الكشف بيحتاج حجز؟', a: 'الأفضل تحجز قبل الحضور عشان نضمن لك وقت كافي للسماع والكشف من غير انتظار.' },
]

function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(' ')
}

const REVEAL_D = (seconds: number) => ({ '--d': `${seconds}s` }) as CSSProperties

function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    const params = new URLSearchParams(window.location.search)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches || params.has('static')
    if (reduce) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function useScrollFx() {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const y = window.scrollY
      setScrolled(y > 24)
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0)
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduce) return
      document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
        const speed = Number(el.dataset.parallax || 0)
        const anchor = el.parentElement
        if (!anchor) return
        const rect = anchor.getBoundingClientRect()
        if (rect.bottom < -240 || rect.top > window.innerHeight + 240) return
        const offset = rect.top + rect.height / 2 - window.innerHeight / 2
        el.style.transform = `translate3d(0, ${(-offset * speed).toFixed(1)}px, 0)`
      })
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return { scrolled, progress }
}

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section))
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
    )
    sections.forEach((section) => io.observe(section))
    return () => io.disconnect()
  }, [ids])
  return active
}

const TOOTH_PATH =
  'M15 13C20 4 30 2 40 5c10-3 20-1 25 8 5 9 2 19-1 27-3 7-3 14-4 24-1 12-6 18-12 18-5 0-7-8-8-18-1-6-1-12-4-12s-4 6-5 12c-1 10-3 18-8 18-6 0-11-6-12-18-1-10-1-17-4-24-3-8-6-18-2-27Z'

function ToothMark({ className }: { className?: string }) {
  return (
    <svg className={cx('tooth-mark', className)} viewBox="0 0 80 92" aria-hidden="true">
      <defs>
        <linearGradient id="tm-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fffdf7" />
          <stop offset="0.5" stopColor="#f3e7d1" />
          <stop offset="1" stopColor="#d3b98d" />
        </linearGradient>
        <linearGradient id="tm-shade" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".8" />
          <stop offset="1" stopColor="#9c835c" stopOpacity=".28" />
        </linearGradient>
      </defs>
      <path d={TOOTH_PATH} fill="url(#tm-fill)" stroke="#c9ad7d" strokeOpacity=".55" strokeWidth="1.2" />
      <path d="M22 17c5-6 12-7 18-4 7-3 14-2 18 4-5-1-11 2-17 8-5-5-12-8-19-8Z" fill="url(#tm-shade)" opacity=".7" />
    </svg>
  )
}

function Emblem() {
  return (
    <svg className="emblem" viewBox="0 0 400 400" role="img" aria-label="ابتسامة مطمئنة — شعار مركز الدكتور مايكل عبدالملاك ذكي">
      <defs>
        <linearGradient id="emb-brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e6c894" />
          <stop offset=".45" stopColor="#b4884a" />
          <stop offset="1" stopColor="#8a6329" />
        </linearGradient>
        <linearGradient id="emb-tooth" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fffefb" />
          <stop offset=".52" stopColor="#fbf3e3" />
          <stop offset="1" stopColor="#e3cfa9" />
        </linearGradient>
        <radialGradient id="emb-glow" cx=".5" cy=".42" r=".55">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".96" />
          <stop offset=".62" stopColor="#f8ecd4" stopOpacity=".55" />
          <stop offset="1" stopColor="#f8ecd4" stopOpacity="0" />
        </radialGradient>
        <filter id="emb-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="16" stdDeviation="12" floodColor="#8a6329" floodOpacity=".3" />
        </filter>
      </defs>
      <circle cx="200" cy="200" r="188" fill="none" stroke="rgba(169,125,63,.34)" strokeWidth="1.4" strokeDasharray="1 10" strokeLinecap="round" />
      <circle cx="200" cy="200" r="158" fill="url(#emb-glow)" stroke="rgba(169,125,63,.36)" strokeWidth="1.2" />
      <circle cx="200" cy="200" r="124" fill="none" stroke="rgba(169,125,63,.2)" strokeWidth="1" />
      <g filter="url(#emb-shadow)">
        <path d={TOOTH_PATH} transform="translate(119 60) scale(2.1)" fill="url(#emb-tooth)" stroke="#fffaf0" strokeWidth=".9" strokeLinejoin="round" />
        <path d="M22 17c5-6 12-7 18-4 7-3 14-2 18 4-5-1-11 2-17 8-5-5-12-8-19-8Z" transform="translate(119 60) scale(2.1)" fill="rgba(255,255,255,.72)" />
      </g>
      <path d="M82 226 C124 340 276 340 318 226" fill="none" stroke="url(#emb-brass)" strokeWidth="11" strokeLinecap="round" />
      <path d="M102 229 C136 288 264 288 298 229" fill="none" stroke="rgba(255,255,255,.78)" strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="82" cy="226" r="6" fill="#d8775a" />
      <circle cx="318" cy="226" r="6" fill="#d8775a" />
      <path d="M96 104l4.4 10.6L111 119l-10.6 4.4L96 134l-4.4-10.6L81 119l10.6-4.4z" fill="#c79f5c" />
      <path d="M312 118l3.4 8.2 8.2 3.4-8.2 3.4-3.4 8.2-3.4-8.2-8.2-3.4 8.2-3.4z" fill="#c79f5c" opacity=".85" />
      <circle cx="322" cy="176" r="3" fill="#a97d3f" opacity=".7" />
      <circle cx="78" cy="162" r="2.4" fill="#a97d3f" opacity=".7" />
    </svg>
  )
}

function OrbitBadge() {
  return (
    <div className="orbit-badge" aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <defs>
          <path id="orbit-path" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
        </defs>
        <text>
          <textPath href="#orbit-path" startOffset="0" textLength="282" lengthAdjust="spacing">
            DENTAL CARE • BANHA • 40+ YEARS •
          </textPath>
        </text>
      </svg>
      <span><ToothMark /></span>
    </div>
  )
}

function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const [value, setValue] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      new URLSearchParams(window.location.search).has('static')
    if (reduce) {
      setValue(to)
      return
    }
    let raf = 0
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        io.disconnect()
        const start = performance.now()
        const run = (now: number) => {
          const t = Math.min(1, (now - start) / 1500)
          setValue(Math.round(to * (1 - Math.pow(1 - t, 3))))
          if (t < 1) raf = requestAnimationFrame(run)
        }
        raf = requestAnimationFrame(run)
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [to])
  return <span ref={ref}>{value}{suffix}</span>
}

function Photo({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  if (failed) return null
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="مركز الدكتور مايكل عبدالملاك ذكي — الرئيسية">
      <span className="brand__mark"><ToothMark /></span>
      <span className="brand__text">
        <b>ABDEL MALAK</b>
        <em>DENTAL · BANHA</em>
      </span>
    </a>
  )
}

function Header({ scrolled, active, onMenu }: { scrolled: boolean; active: string; onMenu: () => void }) {
  return (
    <header className={cx('site-header', scrolled && 'is-scrolled')}>
      <div className="wrap site-header__inner">
        <Brand />
        <nav className="site-nav" aria-label="التنقل الرئيسي">
          {NAV.map((item) => (
            <a key={item.id} href={`#${item.id}`} className={cx(active === item.id && 'is-active')}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="site-header__actions">
          <a className="header-phone" href={PHONE_HREF} dir="ltr">
            <Phone size={14} />
            <span>{PHONE_DISPLAY}</span>
          </a>
          <a className="btn btn--primary btn--sm header-cta" href="#contact">
            احجز موعدك
            <ArrowUpRight size={15} />
          </a>
          <button type="button" className="menu-button" aria-label="فتح القائمة" onClick={onMenu}>
            <Menu size={20} />
          </button>
        </div>
      </div>
    </header>
  )
}

function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])
  if (!open) return null
  return (
    <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="قائمة التنقل">
      <div className="mobile-menu__top">
        <Brand />
        <button type="button" className="menu-button mobile-menu__close" aria-label="إغلاق القائمة" onClick={onClose}>
          <X size={20} />
        </button>
      </div>
      <nav className="mobile-menu__nav">
        {NAV.map((item, index) => (
          <a key={item.id} href={`#${item.id}`} onClick={onClose}>
            <span className="mobile-menu__num">{String(index + 1).padStart(2, '0')}</span>
            {item.label}
          </a>
        ))}
      </nav>
      <div className="mobile-menu__foot">
        <div className="mobile-menu__areas">{AREAS.join(' · ')}</div>
        <div className="mobile-menu__actions">
          <a className="btn btn--primary" href={PHONE_HREF} onClick={onClose}>
            <Phone size={16} /> اتصل للحجز
          </a>
          <a className="btn btn--ghost" href={MESSENGER} target="_blank" rel="noreferrer" onClick={onClose}>
            <MessageCircle size={16} /> Messenger
          </a>
        </div>
      </div>
    </div>
  )
}

function Intro() {
  const [phase, setPhase] = useState<'show' | 'leaving' | 'gone'>(() => {
    const params = new URLSearchParams(window.location.search)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches || params.has('static')
    return reduce ? 'gone' : 'show'
  })
  useEffect(() => {
    if (phase !== 'show') return
    const t1 = window.setTimeout(() => setPhase('leaving'), 1250)
    const t2 = window.setTimeout(() => setPhase('gone'), 1950)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [phase])
  if (phase === 'gone') return null
  return (
    <div className={cx('intro', phase === 'leaving' && 'is-leaving')} aria-hidden="true">
      <div className="intro__inner">
        <span className="intro__mark"><ToothMark /></span>
        <span className="intro__name">ABDEL MALAK</span>
        <span className="intro__sub">DENTAL · BANHA</span>
        <span className="intro__bar"><i /></span>
      </div>
    </div>
  )
}

function QuickDock() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <nav className={cx('quick-dock', visible && 'is-visible')} aria-label="تواصل سريع">
      <a className="quick-dock__item quick-dock__item--wa" href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="كلمنا على واتساب">
        <MessageCircle size={20} />
        <span className="quick-dock__label">كلمنا واتساب</span>
      </a>
      <a className="quick-dock__item" href={PHONE_HREF} aria-label="اتصل بالعيادة">
        <Phone size={19} />
        <span className="quick-dock__label">اتصل بالعيادة</span>
      </a>
      <a className="quick-dock__item" href={MAPS} target="_blank" rel="noreferrer" aria-label="موقع العيادة على الخريطة">
        <MapPin size={19} />
        <span className="quick-dock__label">موقع العيادة</span>
      </a>
    </nav>
  )
}

function Hero() {
  const artRef = useRef<HTMLDivElement>(null)
  const tilt = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return
    const el = artRef.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = el.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    el.style.setProperty('--ry', `${(px * 12).toFixed(2)}deg`)
    el.style.setProperty('--rx', `${(-py * 9).toFixed(2)}deg`)
  }
  const untilt = () => {
    const el = artRef.current
    if (!el) return
    el.style.setProperty('--ry', '0deg')
    el.style.setProperty('--rx', '0deg')
  }
  const spotlight = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType === 'touch') return
    event.currentTarget.style.setProperty('--mx', `${((event.clientX / window.innerWidth) * 100).toFixed(1)}%`)
    event.currentTarget.style.setProperty('--my', `${((event.clientY / window.innerHeight) * 100).toFixed(1)}%`)
  }
  return (
    <section className="hero" id="home" onPointerMove={spotlight}>
      <div className="orb orb--a" data-parallax="0.07" aria-hidden="true" />
      <div className="orb orb--b" data-parallax="-0.05" aria-hidden="true" />
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <span className="hero__pill" data-reveal>
            <span className="dot" /> عيادة أسنان في قلب بنها
          </span>
          <h1 data-reveal style={REVEAL_D(0.06)}>
            <span>ابتسامتك</span>
            <span>تبدأ بخطوة</span>
            <span className="accent">
              مطمئنة.
              <svg className="underline" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
                <path d="M4 17 C58 6 128 21 184 12 C224 6 262 14 296 8" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="lede hero__lede" data-reveal style={REVEAL_D(0.12)}>
            مركز الدكتور/ مايكل عبدالملاك ذكي — خبرة أكتر من 40 سنة في طب الأسنان. بنسمع الأول، ونشرح بهدوء، ونمشي معاك خطوة بخطوة من أول سؤال لحد الابتسامة المطمئنة.
          </p>
          <div className="hero__actions" data-reveal style={REVEAL_D(0.18)}>
            <a className="btn btn--primary" href={PHONE_HREF}>
              <Phone size={17} />
              احجز موعدك
              <ArrowUpRight size={16} />
            </a>
            <a className="btn btn--ghost" href={MESSENGER} target="_blank" rel="noreferrer">
              <MessageCircle size={17} />
              اسأل على ماسنجر
            </a>
          </div>
          <ul className="hero__trust" data-reveal style={REVEAL_D(0.24)}>
            <li><span className="check"><Check size={12} /></span> أكتر من 40 سنة خبرة</li>
            <li><span className="check"><Check size={12} /></span> General Dentist</li>
            <li><span className="check"><Check size={12} /></span> بنها · شارع سعد زغلول</li>
          </ul>
        </div>

        <div className="hero__art" data-reveal style={REVEAL_D(0.12)}>
          <div className="hero-art__inner" data-parallax="0.035" ref={artRef} onPointerMove={tilt} onPointerLeave={untilt}>
            <div className="hero-plate">
              <span className="hero-plate__tag">ABDEL MALAK / DENTAL</span>
              <Emblem />
              <span className="hero-plate__foot"><i /> بنها — من أكتر من 40 سنة</span>
            </div>
            <OrbitBadge />
            <div className="float-card float-card--exp">
              <span className="float-card__icon"><Sparkles size={18} /></span>
              <span>
                <strong>40+</strong>
                <b>سنة خبرة</b>
              </span>
            </div>
            <div className="float-card float-card--loc">
              <span className="float-card__icon"><MapPin size={18} /></span>
              <span>
                <b>العيادة في بنها</b>
                <small>شارع سعد زغلول · برج العناني</small>
              </span>
            </div>
          </div>
        </div>
      </div>
      <a className="hero__scroll" href="#about" aria-label="اكتشف العيادة">
        <span>اكتشف العيادة</span>
        <ArrowDown size={15} />
      </a>
    </section>
  )
}

function Marquee() {
  const items = [...AREAS, 'General Dentist', 'أكتر من 40 سنة خبرة']
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((group) => (
          <div className="marquee__group" key={group}>
            {items.map((item) => (
              <span key={item}><b>{item}</b><i>✦</i></span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function Stats() {
  return (
    <section className="stats" aria-label="أرقام عن العيادة">
      <div className="wrap stats__grid">
        <div className="stat" data-reveal>
          <div className="stat__num"><CountUp to={40} suffix="+" /></div>
          <div className="stat__label">سنة خبرة</div>
          <div className="stat__sub">General Dentist · بنها</div>
        </div>
        <div className="stat" data-reveal style={REVEAL_D(0.08)}>
          <div className="stat__num">05</div>
          <div className="stat__label">مناطق بنخدمها</div>
          <div className="stat__sub">بنها · شبين الكوم · الزقازيق · شبرا الخيمة · طوخ</div>
        </div>
        <div className="stat" data-reveal style={REVEAL_D(0.16)}>
          <div className="stat__num">04</div>
          <div className="stat__label">خطوات واضحة</div>
          <div className="stat__sub">من أول مكالمة لحد المتابعة</div>
        </div>
        <div className="stat" data-reveal style={REVEAL_D(0.24)}>
          <div className="stat__num">01</div>
          <div className="stat__label">قاعدة ثابتة</div>
          <div className="stat__sub">نسمعك قبل أي خطة علاج</div>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section about" id="about">
      <div className="wrap about__grid">
        <div className="about__visual" data-reveal>
          <div className="portrait">
            <span className="portrait__tag">ABDEL MALAK / DENTAL</span>
            <div className="portrait__mono">
              <ToothMark />
              <span>M</span>
              <em>DENTAL · BANHA</em>
            </div>
            <span className="portrait__foot">مركز الدكتور/ مايكل عبدالملاك ذكي — بنها</span>
            <Photo className="portrait__photo" src={IMG.doctor} alt="الدكتور/ مايكل عبدالملاك ذكي" />
          </div>
          <div className="portrait__chip">
            <span className="float-card__icon"><ShieldCheck size={18} /></span>
            <span>
              <b>General Dentist</b>
              <small>خبرة أكتر من 40 سنة</small>
            </span>
          </div>
        </div>

        <div className="about__content">
          <span className="eyebrow" data-reveal>عن الدكتور <em>ABOUT</em></span>
          <h2 data-reveal style={REVEAL_D(0.05)}>
            أربعين سنة… من <span className="accent">الدقة والهدوء.</span>
          </h2>
          <p className="lede" data-reveal style={REVEAL_D(0.1)}>
            الدكتور/ مايكل عبدالملاك ذكي، طبيب أسنان عام بخبرة تتجاوز 40 سنة. على مدار كل السنين دي، فضلت القاعدة واحدة: المريض اللي داخلك مش حالة في ملف… ده حد عنده سؤال، وقلق أحيانًا، ومحتاج حد يسمعه ويفهمه قبل أي حاجة.
          </p>
          <p className="lede about__second" data-reveal style={REVEAL_D(0.14)}>
            في المركز بنشتغل بهدوء ووضوح: كشف دقيق، شرح بسيط للخيارات، وخطة علاج على قد حالتك — عشان تخرج وأنت فاهم ومطمن، مش بس متعالج.
          </p>

          <div className="principles" data-reveal style={REVEAL_D(0.18)}>
            <div className="principle">
              <span>01</span>
              <b>نسمع الأول</b>
              <small>شكواك هي بداية الخريطة.</small>
            </div>
            <div className="principle">
              <span>02</span>
              <b>نشرح بهدوء</b>
              <small>من غير مصطلحات تقيلة ولا ضغط.</small>
            </div>
            <div className="principle">
              <span>03</span>
              <b>نهتم بالتفاصيل</b>
              <small>دقة في الشغل، ومتابعة بعد الجلسة.</small>
            </div>
          </div>

          <div className="about__sign" data-reveal style={REVEAL_D(0.22)}>
            <div>
              <b>الدكتور/ مايكل عبدالملاك ذكي</b>
              <span>General Dentist · بنها</span>
            </div>
            <a className="text-link" href="#services">
              تعرف على الخدمات
              <ArrowLeft size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="section services" id="services">
      <div className="wrap">
        <div className="services__head">
          <div className="services__title">
            <span className="eyebrow" data-reveal>الخدمات <em>SERVICES</em></span>
            <h2 data-reveal style={REVEAL_D(0.05)}>
              رعاية للابتسامة… <span className="accent">على مقاسك.</span>
            </h2>
          </div>
          <p className="services__note" data-reveal style={REVEAL_D(0.1)}>
            كل حالة ليها تفاصيلها، وكل خطة بتبدأ من سماعك. دي الخدمات اللي بنقدمها في المركز — والشرح دايمًا قبل أي خطوة.
          </p>
        </div>

        <div className="services__grid">
          {SERVICES.map((service, index) => {
            const Icon = service.icon
            return (
              <article className="service" key={service.title} data-reveal style={REVEAL_D(index * 0.06)}>
                <div className="service__top">
                  <span className="service__icon"><Icon size={22} strokeWidth={1.7} /></span>
                  <span className="service__num">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
              </article>
            )
          })}
        </div>

        <p className="services__fine" data-reveal>
          <ShieldCheck size={15} />
          أي خطة علاج بتتحدد بعد الكشف والسماع — مش من على النت. لو مش متأكد إيه اللي محتاجه، اتصل ونقولك ببساطة.
        </p>
      </div>
    </section>
  )
}

function Why() {
  return (
    <section className="section why" id="why">
      <div className="wrap">
        <div className="why__head">
          <span className="eyebrow" data-reveal>ليه إحنا <em>HOW IT WORKS</em></span>
          <h2 data-reveal style={REVEAL_D(0.05)}>
            أربع خطوات… <span className="accent">وتكون مطمئن.</span>
          </h2>
          <p className="lede" data-reveal style={REVEAL_D(0.1)}>
            من أول مكالمة لحد ما تخرج بابتسامة مرتاحة، الطريق واضح: مفيش مفاجآت، ومفيش استعجال، ومفيش كلام معقد.
          </p>
        </div>
        <div className="steps">
          {STEPS.map((step, index) => (
            <article className="step" key={step.num} data-reveal style={REVEAL_D(index * 0.07)}>
              <span className="step__num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Band() {
  return (
    <section className="band" aria-label="الموقع ومناطق الخدمة">
      <svg className="band__rings" viewBox="0 0 600 600" data-parallax="-0.04" aria-hidden="true">
        <g fill="none" stroke="rgba(231,214,180,.16)" strokeWidth="1.2">
          <circle cx="300" cy="300" r="110" />
          <circle cx="300" cy="300" r="180" strokeDasharray="3 9" />
          <circle cx="300" cy="300" r="250" />
          <circle cx="300" cy="300" r="320" strokeDasharray="2 12" />
        </g>
        <circle cx="300" cy="120" r="5" fill="#c79f5c" />
        <circle cx="132" cy="378" r="3" fill="#d8775a" />
      </svg>
      <div className="wrap band__grid">
        <div className="band__content">
          <span className="eyebrow" data-reveal>قريبين منك <em>LOCATION</em></span>
          <h2 data-reveal style={REVEAL_D(0.05)}>
            في القلب من <span className="accent">بنها.</span>
          </h2>
          <p className="lede" data-reveal style={REVEAL_D(0.1)}>
            العيادة في شارع سعد زغلول — قلب بنها. استقبلنا مرضى من بنها والمناطق المجاورة، ولسه بنستقبل كل اللي بيدور على دكتور يسمعه ويفهمه قبل ما يشتغل.
          </p>
          <div className="band__areas" data-reveal style={REVEAL_D(0.14)}>
            {AREAS.map((area) => (
              <span key={area}>{area}</span>
            ))}
          </div>
          <div className="band__actions" data-reveal style={REVEAL_D(0.18)}>
            <a className="btn btn--primary" href={PHONE_HREF}>
              <Phone size={16} /> اتصل للوصول
            </a>
            <a className="btn btn--light" href={MAPS} target="_blank" rel="noreferrer">
              <Navigation size={16} /> افتح على الخريطة
            </a>
          </div>
        </div>

        <aside className="loc-card" data-reveal style={REVEAL_D(0.12)}>
          <div className="loc-card__top">
            <span className="loc-card__pin"><MapPin size={20} /></span>
            <div>
              <b>مركز الدكتور/ مايكل عبدالملاك ذكي</b>
              <small>DENTAL CLINIC · BANHA</small>
            </div>
          </div>
          <div className="loc-card__address">
            <p>{ADDRESS_LINE_1}</p>
            <p>{ADDRESS_LINE_2}</p>
          </div>
          <div className="loc-card__rows">
            <div>
              <span className="loc-card__icon"><Navigation size={15} /></span>
              <span><small>علامة مميزة</small>فوق QNB — الدور الثالث</span>
            </div>
            <div>
              <span className="loc-card__icon"><Phone size={15} /></span>
              <span><small>للتنسيق والاستفسار</small><a href={PHONE_HREF} dir="ltr">{PHONE_DISPLAY}</a></span>
            </div>
          </div>
          <div className="loc-card__foot" dir="ltr">
            <span>30.46°N / 31.18°E</span>
            <span>BANHA · EGYPT</span>
          </div>
        </aside>
      </div>

      <div className="wrap">
        <div className="band__map" data-reveal>
          <iframe
            title="موقع مركز الدكتور/ مايكل عبدالملاك ذكي على خريطة Google"
            src={MAP_EMBED}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="band__map-bar">
            <span><MapPin size={14} /> {ADDRESS_LINE_1} — {ADDRESS_LINE_2}</span>
            <a className="text-link text-link--light" href={MAPS} target="_blank" rel="noreferrer">
              الاتجاهات على Google Maps <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Voices() {
  const commitments = [
    'بنسمع قبل ما نتكلم، وبنشرح قبل ما نبدأ.',
    'خطة علاج واضحة بتتكلفتها قبل أي خطوة.',
    'متابعة بعد الجلسة للاطمئنان على النتيجة.',
  ]
  return (
    <section className="section voices" id="voices">
      <div className="wrap">
        <div className="voices__head">
          <span className="eyebrow" data-reveal>كلام الناس <em>VOICES</em></span>
          <h2 data-reveal style={REVEAL_D(0.05)}>
            أحلى حاجة… <span className="accent">حد يطمن ويضحك.</span>
          </h2>
        </div>
        <div className="voices__grid">
          <figure className="quote-card" data-reveal>
            <span className="quote-card__mark" aria-hidden="true">”</span>
            <blockquote>«هدفنا إنك تخرج فاهم ومطمن… مش بس متعالج.»</blockquote>
            <figcaption>
              <span>كلمة من الدكتور</span>
              آراء مرضانا الحقيقيين هتتنشر هنا بعد موافقتهم — بنفضل الصدق على أي كلام.
            </figcaption>
            <div className="quote-card__foot">
              <span className="quote-card__avatar" aria-hidden="true"><ToothMark /></span>
              <span><b>الدكتور/ مايكل عبدالملاك ذكي</b><small>General Dentist · بنها</small></span>
            </div>
          </figure>

          <div className="voices__side" data-reveal style={REVEAL_D(0.1)}>
            <h3>اللي بنلتزم بيه</h3>
            <ul>
              {commitments.map((item) => (
                <li key={item}><span className="check"><Check size={12} /></span>{item}</li>
              ))}
            </ul>
            <div className="voices__side-foot">
              <span className="voices__dots" aria-hidden="true"><i /><i /><i /></span>
              <p>أراء حقيقية بس… لأن الثقة مش بتتكتب.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className="section faq" id="faq">
      <div className="wrap faq__grid">
        <div className="faq__intro">
          <span className="eyebrow" data-reveal>أسئلة شائعة <em>FAQ</em></span>
          <h2 data-reveal style={REVEAL_D(0.05)}>
            قبل ما <span className="accent">تسأل…</span>
          </h2>
          <p className="lede" data-reveal style={REVEAL_D(0.1)}>
            جمعنا أكتر الأسئلة اللي بتوصلنا. ولو سؤالك مش هنا، المكالمة أسهل وأسرع.
          </p>
          <a className="faq__call" href={PHONE_HREF} data-reveal style={REVEAL_D(0.14)}>
            <span className="float-card__icon"><Phone size={18} /></span>
            <span>
              <small>اتصل بنا</small>
              <b dir="ltr">{PHONE_DISPLAY}</b>
            </span>
          </a>
        </div>

        <div className="faq__list" data-reveal style={REVEAL_D(0.12)}>
          {FAQS.map((item, index) => {
            const isOpen = open === index
            return (
              <div className={cx('faq__item', isOpen && 'is-open')} key={item.q}>
                <button
                  type="button"
                  className="faq__q"
                  aria-expanded={isOpen}
                  aria-controls={`faq-a-${index}`}
                  id={`faq-q-${index}`}
                  onClick={() => setOpen(isOpen ? null : index)}
                >
                  <span>{item.q}</span>
                  <span className="faq__icon" aria-hidden="true"><Plus size={16} /></span>
                </button>
                <div className="faq__answer" id={`faq-a-${index}`} role="region" aria-labelledby={`faq-q-${index}`}>
                  <div><p>{item.a}</p></div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="contact__panel">
          <div className="contact__glow" aria-hidden="true" />
          <div className="contact__grid">
            <div className="contact__content">
              <span className="eyebrow" data-reveal>الخطوة الجاية <em>NEXT STEP</em></span>
              <h2 data-reveal style={REVEAL_D(0.05)}>
                جاهز تبتدي؟… <span className="accent">إحنا في انتظارك.</span>
              </h2>
              <p className="lede" data-reveal style={REVEAL_D(0.1)}>
                مكالمة واحدة تكفي: احكي لنا إيه اللي مضايقك، وهنرتب معاك ميعاد مناسب، ونوضح لك كل حاجة قبل الحضور.
              </p>
              <a className="contact__phone" href={PHONE_HREF} dir="ltr" data-reveal style={REVEAL_D(0.14)}>
                <span className="contact__phone-icon"><Phone size={22} /></span>
                {PHONE_DISPLAY}
              </a>
              <div className="contact__actions" data-reveal style={REVEAL_D(0.18)}>
                <a className="btn btn--primary" href={PHONE_HREF}>
                  <Phone size={16} /> اتصل للحجز
                </a>
                <a className="btn btn--light" href={MESSENGER} target="_blank" rel="noreferrer">
                  <MessageCircle size={16} /> راسلنا على Messenger
                </a>
                <a className="btn btn--light" href={WHATSAPP} target="_blank" rel="noreferrer">
                  <MessageCircle size={16} /> واتساب
                </a>
              </div>
              <p className="contact__fine" data-reveal style={REVEAL_D(0.22)}>
                <Clock3 size={15} />
                اتصل للتأكد من مواعيد العمل قبل الزيارة — المواعيد بتختلف من يوم للتاني.
              </p>
            </div>

            <aside className="book-card" data-reveal style={REVEAL_D(0.14)}>
              <div className="book-card__head">
                <span className="book-card__logo"><ToothMark /></span>
                <div>
                  <b>بيانات الزيارة</b>
                  <small>ABDEL MALAK DENTAL · BANHA</small>
                </div>
              </div>
              <div className="book-card__rows">
                <div>
                  <span className="book-card__icon"><MapPin size={16} /></span>
                  <span><small>العنوان</small>{ADDRESS_LINE_1}<br />{ADDRESS_LINE_2}</span>
                </div>
                <div>
                  <span className="book-card__icon"><Phone size={16} /></span>
                  <span><small>الهاتف</small><a href={PHONE_HREF} dir="ltr">{PHONE_DISPLAY}</a></span>
                </div>
                <div>
                  <span className="book-card__icon"><MessageCircle size={16} /></span>
                  <span><small>ماسنجر</small><a href={MESSENGER} target="_blank" rel="noreferrer">m.me/abdelmalakdental</a></span>
                </div>
                <div>
                  <span className="book-card__icon"><MessageCircle size={16} /></span>
                  <span><small>واتساب</small><a href={WHATSAPP} target="_blank" rel="noreferrer" dir="ltr">{PHONE_DISPLAY}</a></span>
                </div>
                <div>
                  <span className="book-card__icon"><Navigation size={16} /></span>
                  <span><small>مناطق الخدمة</small>{AREAS.join(' · ')}</span>
                </div>
              </div>
              <div className="book-card__foot">
                <span className="dot" /> بنرد عليك في أقرب وقت
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <Brand />
            <p>عيادة أسنان في قلب بنها. خبرة أكتر من 40 سنة، وسماع قبل أي حاجة.</p>
          </div>
          <div className="footer__col">
            <h4>تنقل سريع</h4>
            {NAV.map((item) => (
              <a key={item.id} href={`#${item.id}`}>{item.label}</a>
            ))}
          </div>
          <div className="footer__col">
            <h4>تواصل</h4>
            <a href={PHONE_HREF} dir="ltr" className="footer__ltr">{PHONE_DISPLAY}</a>
            <a href={MESSENGER} target="_blank" rel="noreferrer">Messenger</a>
            <span>{ADDRESS_LINE_1}<br />{ADDRESS_LINE_2}</span>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© 2026 مركز الدكتور/ مايكل عبدالملاك ذكي — بنها</span>
          <span className="footer__mono" dir="ltr">ABDEL MALAK DENTAL / BANHA, EGYPT</span>
        </div>

        <div className="footer__dev" data-reveal>
          <span className="footer__dev-tag">MADE BY</span>
          <a className="footer__dev-link" href={DEV.whatsapp} target="_blank" rel="noreferrer">
            <b>{DEV.name}</b>
            <ArrowUpRight size={15} />
          </a>
          <span className="footer__dev-role" dir="ltr">{DEV.title}</span>
        </div>
      </div>
    </footer>
  )
}

function App() {
  const { scrolled, progress } = useScrollFx()
  const active = useActiveSection(NAV.map((item) => item.id))
  const [menuOpen, setMenuOpen] = useState(false)
  useReveal()

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className="app">
      <Intro />
      <div className="page-bg" aria-hidden="true">
        <div className="page-bg__blob page-bg__blob--one" />
        <div className="page-bg__blob page-bg__blob--two" />
        <div className="page-bg__grid" />
        <div className="page-bg__grain" />
      </div>
      <div className="scroll-progress" aria-hidden="true">
        <span style={{ width: `${progress * 100}%` }} />
      </div>
      <Header scrolled={scrolled} active={active} onMenu={() => setMenuOpen(true)} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <QuickDock />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <About />
        <Services />
        <Why />
        <Band />
        <Voices />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
