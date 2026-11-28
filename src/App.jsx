import React, { useEffect, useRef, useState } from 'react'
import {
  Box,
  CalendarClock,
  Check,
  ChevronRight,
  Cloud,
  Container,
  Database,
  HardDrive,
  Infinity as InfinityIcon,
  Mail,
  Layers,
  Radio,
  Plug,
  MapPin,
  Menu,
  Phone,
  Server,
  Smartphone,
  TrendingUp,
  Users,
  X,
} from 'lucide-react'

const BASE_PRICE = 16526
const BARS = [4, 10, 20, 28]

const tiers = [
  { viewers: 400, extra: 0, total: 16526 },
  { viewers: 1000, extra: 18000, total: 34526 },
  { viewers: 5000, extra: 73000, total: 89526 },
  { viewers: 10000, extra: 133000, total: 149526 },
]

const heroChecks = [
  'Server Infrastructure พร้อมใช้งาน',
  'รองรับ Docker Containers',
  'บริการ CDN สำหรับกระจายการรับชม',
]

const infraGroups = [
  {
    title: 'Core Infrastructure',
    items: [
      { icon: Server, title: 'Server Infrastructure', text: 'โครงสร้าง Server' },
      { icon: Box, title: 'Docker Containers', text: 'ระบบ Container' },
      { icon: Database, title: 'Database', text: 'ระบบฐานข้อมูล' },
      { icon: HardDrive, title: 'Storage', text: 'พื้นที่จัดเก็บข้อมูล' },
    ],
  },
  {
    title: 'Streaming & Connectivity',
    items: [
      { icon: Cloud, title: 'CDN', text: 'กระจายสัญญาณ' },
      { icon: Radio, title: 'Streaming Engine', text: 'ประมวลผลไลฟ์สด' },
      { icon: Layers, title: 'Backend Infrastructure', text: 'ระบบหลังบ้าน' },
      { icon: Plug, title: 'API Infrastructure', text: 'การเชื่อมต่อระบบ' },
    ],
  },
  {
    title: 'Business & Scalability',
    items: [
      { icon: InfinityIcon, title: 'Unlimited Live Sessions', text: 'ไลฟ์ไม่จำกัดจำนวนครั้ง' },
      { icon: Users, title: 'Concurrent Viewers', text: 'รองรับผู้ชมพร้อมกัน' },
      { icon: TrendingUp, title: 'Scalable Capacity', text: 'ขยายระบบได้' },
      { icon: BahtIcon, title: 'Monthly Subscription', text: 'ค่าบริการรายเดือน' },
    ],
  },
]

const showcase = [
  { src: '/app/login.png', label: 'เข้าสู่ระบบ' },
  { src: '/app/home.png', label: 'ชุมชนและโพสต์' },
  { src: '/app/live.png', label: 'ไลฟ์สด' },
]

const flow = [
  { icon: Smartphone, title: 'Application', text: 'แอปพลิเคชัน' },
  { icon: Container, title: 'Containers', text: 'รันบริการแบบ Container' },
  { icon: Server, title: 'Server', text: 'ประมวลผลและจัดการสตรีม' },
  { icon: Cloud, title: 'CDN', text: 'กระจายการรับชม' },
  { icon: Users, title: 'Viewers', text: 'ผู้ชมรับชมได้อย่างเสถียร' },
]

const conditions = [
  'อัตราค่าบริการครอบคลุม Server Infrastructure สำหรับระบบ Live Streaming รวมถึง Docker Containers และ CDN ตามขอบเขตที่กำหนด',
  'ค่าบริการคิดเป็นรายเดือนตามระดับการรองรับจำนวนผู้ชมพร้อมกันที่เลือก',
  'สามารถถ่ายทอดสดได้ไม่จำกัดจำนวนครั้ง ภายใต้ขีดความสามารถของระบบที่กำหนด',
  'จำนวนผู้ชมที่ระบุหมายถึงจำนวนผู้ชมพร้อมกันสูงสุด (Concurrent Viewers) ไม่ใช่จำนวนผู้ใช้งานสะสม',
  'สามารถขยายขีดความสามารถในการรองรับผู้ชมเพิ่มเติมได้ โดยแจ้งความต้องการล่วงหน้า',
  'ค่าใช้จ่ายในการขยายระบบจะได้รับการแจ้งและยืนยันก่อนดำเนินการ',
  'ราคาดังกล่าวไม่รวมภาษีมูลค่าเพิ่ม 7%',
  'ไม่รวมค่าบริการบำรุงรักษาและดูแลแอปพลิเคชัน (M/A)',
  'ไม่รวมค่าพัฒนาหรือปรับปรุงฟังก์ชันเพิ่มเติมของแอปพลิเคชัน',
  'อัตราค่าบริการอาจเปลี่ยนแปลงตามทรัพยากรที่ใช้ รูปแบบการใช้งาน และต้นทุนของผู้ให้บริการโครงสร้างพื้นฐาน โดยจะแจ้งให้ลูกค้าทราบล่วงหน้า',
]

const nav = [
  { href: '#top', label: 'ภาพรวม' },
  { href: '#pricing', label: 'ค่าบริการ' },
  { href: '#included', label: 'บริการที่รวม' },
  { href: '#architecture', label: 'โครงสร้างระบบ' },
]

const fmt = (n) => new Intl.NumberFormat('th-TH').format(n)
const fmt2 = (n) => new Intl.NumberFormat('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)
const WORK_DAYS = 22

function BahtIcon({ size = 30 }) {
  return <span className="baht-icon" style={{ width: size, height: size }} aria-hidden="true">฿</span>
}

function AnimatedNumber({ value, startFrom }) {
  const initial = startFrom ?? value
  const [shown, setShown] = useState(initial)
  const from = useRef(initial)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(value)
      from.current = value
      return undefined
    }
    const start = from.current
    const t0 = performance.now()
    let raf
    const tick = (now) => {
      const p = Math.min((now - t0) / 700, 1)
      const current = start + (value - start) * (1 - Math.pow(1 - p, 3))
      from.current = current
      setShown(current)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    // Fallback: always land on the exact value even if frames are throttled (background tab)
    const settle = setTimeout(() => {
      from.current = value
      setShown(value)
    }, 800)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(settle)
    }
  }, [value])

  return fmt(Math.round(shown))
}

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="VALDUS Live Streaming Infrastructure">
      <img className="brand-logo" src="/valdus-logo-wide.png" alt="VALDUS" />
      <span className="brand-tag">LIVE STREAMING<br />INFRASTRUCTURE</span>
    </a>
  )
}

function Waves() {
  return (
    <svg className="hero-waves" viewBox="0 0 900 600" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="gold-wave" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ecd9a8" stopOpacity="0" />
          <stop offset="0.5" stopColor="#d4b77e" stopOpacity="0.7" />
          <stop offset="1" stopColor="#a8873f" stopOpacity="0" />
        </linearGradient>
      </defs>
      {Array.from({ length: 16 }).map((_, i) => {
        const d = `M 430 ${-40 + i * 5} C 620 ${110 + i * 8}, 560 ${290 + i * 11}, 940 ${260 + i * 15}`
        return (
          <g key={i} className="wave-line" style={{ animationDelay: `${-i * 0.55}s` }}>
            <path d={d} fill="none" stroke="url(#gold-wave)" strokeWidth="1" opacity={0.16 + (i % 5) * 0.06} />
            {i % 2 === 0 && (
              <path
                className="wave-run"
                d={d}
                fill="none"
                stroke="#f2e2b4"
                strokeWidth="1.6"
                strokeLinecap="round"
                pathLength="1000"
                style={{ animationDuration: `${5 + (i % 4) * 1.3}s`, animationDelay: `${-i * 0.9}s` }}
              />
            )}
          </g>
        )
      })}
    </svg>
  )
}

let audioCtx = null
const NOTES = [523.25, 659.25, 783.99, 1046.5]

// Soft chime: higher capacity level plays a longer, rising arpeggio (like turning a volume up)
function playLevel(level) {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (!Ctx) return
    audioCtx = audioCtx || new Ctx()
    if (audioCtx.state === 'suspended') audioCtx.resume()
    const now = audioCtx.currentTime
    for (let i = 0; i <= level; i += 1) {
      const t = now + i * 0.075
      const osc = audioCtx.createOscillator()
      const gain = audioCtx.createGain()
      osc.type = 'sine'
      osc.frequency.value = NOTES[i]
      gain.gain.setValueAtTime(0.0001, t)
      gain.gain.exponentialRampToValueAtTime(0.14, t + 0.012)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45)
      osc.connect(gain).connect(audioCtx.destination)
      osc.start(t)
      osc.stop(t + 0.5)
    }
  } catch {
    /* sound is optional */
  }
}

const rnd = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

function Ambient() {
  return (
    <div className="ambient" aria-hidden="true">
      <span className="glow glow-a" />
      <span className="glow glow-b" />
      {Array.from({ length: 34 }).map((_, i) => (
        <i
          key={`s${i}`}
          className="spark"
          style={{
            '--x': `${rnd(i + 1) * 100}%`,
            '--y': `${rnd(i + 51) * 100}%`,
            '--s': `${2 + rnd(i + 101) * 4}px`,
            '--t': `${3 + rnd(i + 151) * 4}s`,
            '--d': `${-rnd(i + 201) * 7}s`,
          }}
        />
      ))}
      {Array.from({ length: 7 }).map((_, i) => (
        <b
          key={`r${i}`}
          className="streak"
          style={{
            '--y': `${8 + i * 13 + rnd(i + 301) * 6}%`,
            '--w': `${140 + rnd(i + 351) * 200}px`,
            '--t': `${6 + rnd(i + 401) * 6}s`,
            '--d': `${-rnd(i + 451) * 10}s`,
          }}
        />
      ))}
    </div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [tier, setTier] = useState(0)
  const active = tiers[tier]
  const chooseTier = (i) => {
    if (i === tier) return
    setTier(i)
    playLevel(i)
  }

  useEffect(() => {
    const targets = document.querySelectorAll('.reveal-on')
    targets.forEach((el) => el.classList.add('reveal'))
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in')
          io.unobserve(e.target)
        }
      }),
      { threshold: 0.12 },
    )
    targets.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const goPricing = () => {
    setMenuOpen(false)
    document.querySelector('#pricing')?.scrollIntoView({ behavior: 'smooth' })
  }
  const closeMenu = () => setMenuOpen(false)

  return (
    <main id="top">
      <Ambient />
      <header className="site-header">
        <div className="shell nav-row">
          <Brand />
          <nav className="desktop-nav" aria-label="เมนูหลัก">
            {nav.map((item, i) => (
              <a key={item.href} href={item.href} className={i === 0 ? 'active' : ''}>{item.label}</a>
            ))}
          </nav>
          <div className="header-actions">
            <button className="gold-button small" onClick={goPricing}>ดูอัตราค่าบริการ</button>
            <button
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? 'ปิดเมนู' : 'เปิดเมนู'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" id="mobile-menu" aria-label="เมนูมือถือ">
            <div className="shell mobile-nav-inner">
              {nav.map((item) => (
                <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>
              ))}
              <button className="gold-button" onClick={goPricing}>ดูอัตราค่าบริการ</button>
            </div>
          </nav>
        )}
      </header>

      <section className="hero">
        <Waves />
        <div className="shell hero-inner">
          <p className="eyebrow">LIVE STREAMING INFRASTRUCTURE</p>
          <h1>โครงสร้างพื้นฐานสำหรับ<br />ระบบถ่ายทอดสดของคุณ</h1>
          <p className="hero-lead">
            บริการ Server Infrastructure สำหรับระบบ Live Streaming พร้อม Docker Containers และ CDN
            เพื่อการถ่ายทอดสดที่เสถียร รองรับผู้ชมจำนวนมาก และสามารถขยายได้ในอนาคต
          </p>
          <div className="hero-stats">
            <div>
              <span className="stat-label">ค่าบริการเริ่มต้น</span>
              <strong className="gold-number"><AnimatedNumber value={BASE_PRICE} startFrom={0} /> <small>บาท / เดือน</small></strong>
            </div>
            <div className="stat-divider" />
            <div>
              <span className="stat-label">รองรับผู้ชมพร้อมกัน</span>
              <strong className="white-number"><AnimatedNumber value={400} startFrom={0} /> <small>คน</small></strong>
            </div>
          </div>
          <ul className="hero-checks">
            {heroChecks.map((c) => (
              <li key={c}><Check size={17} /> {c}</li>
            ))}
          </ul>
          <button className="gold-button" onClick={goPricing}>ดูอัตราค่าบริการ</button>
        </div>
      </section>

      <section className="infra reveal-on" id="included">
        <div className="shell">
          <p className="eyebrow">INFRASTRUCTURE INCLUDED</p>
          <h2>องค์ประกอบที่รวมอยู่ในค่าบริการ</h2>
          {infraGroups.map((group) => (
            <div className="infra-group" key={group.title}>
              <h3 className="infra-group-title">{group.title}</h3>
              <ul className="infra-list">
                {group.items.map(({ icon: Icon, title, text }) => (
                  <li key={title}>
                    <Icon size={30} strokeWidth={1.4} />
                    <div>
                      <strong>{title}</strong>
                      <span>{text}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="shell block reveal-on" id="pricing">
        <div className="block-head">
          <div>
            <p className="eyebrow">CAPACITY EXPANSION</p>
            <h2>ขยายจำนวนผู้ชมตามการเติบโต</h2>
          </div>
        </div>
        <div className="capacity">
          <div className="capacity-price">
            <span className="stat-label">{tier === 0 ? 'ค่าบริการเริ่มต้น' : 'ค่าบริการรวม'}</span>
            <strong className="gold-number" aria-live="polite"><AnimatedNumber value={active.total} /> <small>บาท / เดือน</small></strong>
            <span className="stat-sub">รองรับผู้ชมพร้อมกัน {fmt(active.viewers)} คน</span>
            {active.extra > 0 && (
              <span className="stat-breakdown">
                ค่าบริการพื้นฐาน {fmt(BASE_PRICE)} + ค่าใช้จ่ายเพิ่มเติม {fmt(active.extra)} บาท
              </span>
            )}
          </div>
          <div className="capacity-picker">
            <span className="picker-label">เลือกจำนวนผู้ชมพร้อมกัน</span>
            <div className="volume" style={{ '--p': `${(tier / (tiers.length - 1)) * 100}%` }}>
              <div className="volume-bars" aria-hidden="true">
                {Array.from({ length: 28 }, (_, i) => (
                  <i
                    key={i}
                    className={i < BARS[tier] ? 'on' : ''}
                    style={{ '--h': `${22 + i * 2.9}%`, '--i': i }}
                  />
                ))}
              </div>
              <input
                type="range"
                min="0"
                max={tiers.length - 1}
                step="1"
                value={tier}
                onChange={(e) => chooseTier(Number(e.target.value))}
                aria-label="ปรับจำนวนผู้ชมพร้อมกัน"
                aria-valuetext={`${fmt(active.viewers)} คน`}
              />
              <div className="volume-labels">
                {tiers.map((t, i) => (
                  <button
                    key={t.viewers}
                    type="button"
                    className={tier === i ? 'on' : ''}
                    onClick={() => chooseTier(i)}
                    aria-label={`เลือก ${fmt(t.viewers)} คน`}
                  >
                    {fmt(t.viewers)}<small> คน</small>
                  </button>
                ))}
              </div>
            </div>
            <span className="picker-note">สามารถอัปเกรดความจุได้ภายหลังตามการเติบโตของผู้ชม</span>
            {active.extra > 0 && (
              <div className="temporary-note" key={active.viewers} aria-live="polite">
                <CalendarClock size={22} strokeWidth={1.5} aria-hidden="true" />
                <p>
                  <strong>กรณีขยายเป็น {fmt(active.viewers)} คนเฉพาะวันที่ถ่ายทอดสด</strong>
                  <span>แจ้งทีมงานล่วงหน้า ค่าใช้จ่ายเพิ่มประมาณ {fmt2(active.extra / WORK_DAYS)} บาทต่อวัน</span>
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="shell block showcase reveal-on" id="showcase">
        <div className="showcase-copy">
          <p className="eyebrow">APPLICATION SHOWCASE</p>
          <h2>ตัวอย่างแอปที่ใช้งานบน <br />Infrastructure นี้</h2>
          <p>
            ตัวอย่างแอปพลิเคชันสำหรับการถ่ายทอดสด<br />
            ที่ทำงานบน Server และ Live Streaming <br />
            Infrastructure ของ VALDUS
          </p>
        </div>
        <div className="phones">
          {showcase.map((item) => (
            <figure className="phone" key={item.src}>
              <img src={item.src} alt={item.label} loading="lazy" />
            </figure>
          ))}
        </div>
      </section>

      <section className="shell block reveal-on" id="architecture">
        <div className="block-head">
          <div>
            <p className="eyebrow">SYSTEM ARCHITECTURE</p>
            <h2>ข้อมูลเดินทางผ่านระบบอย่างไร</h2>
          </div>
        </div>
        <ol className="flow">
          {flow.map(({ icon: Icon, title, text }, i) => (
            <li key={title}>
              <span className="flow-icon"><Icon size={26} strokeWidth={1.5} /></span>
              <strong>{title}</strong>
              <small>{text}</small>
              {i < flow.length - 1 && <ChevronRight className="flow-arrow" size={22} />}
            </li>
          ))}
        </ol>
      </section>

      <section className="shell block conditions reveal-on" id="conditions">
        <div>
          <p className="eyebrow">SERVICE CONDITIONS</p>
          <h2>เงื่อนไขค่าบริการ</h2>
        </div>
        <ul>
          {conditions.map((c, i) => (
            <li key={c} style={{ '--i': i }}><span className="tick"><Check size={14} /></span>{c}</li>
          ))}
        </ul>
      </section>

      <footer id="contact">
        <div className="shell footer-main reveal-on">
          <Brand />
          <div className="footer-col">
            <h3>บริษัท วัลดัส อินเตอร์แอคทีฟ จำกัด</h3>
            <p><MapPin size={16} /> 124 ถนนสุขาภิบาล 5 แขวงท่าแร้ง เขตบางเขน กรุงเทพมหานคร 10220</p>
            <p className="reg">เลขทะเบียน 0105564086120</p>
          </div>
          <div className="footer-col">
            <h3>VALDUS INTERACTIVE CO., LTD.</h3>
            <p><MapPin size={16} /> 124 Sukhaphiban 5 Road, Tha Raeng, Bang Khen, Bangkok 10220</p>
            <p className="reg">Registration No. 0105564086120</p>
          </div>
          <div className="footer-col">
            <h3>ติดต่อเรา</h3>
            <a href="tel:+66614935625"><Phone size={16} /> 061-493-5625</a>
            <a href="mailto:contact@valdus.co.th"><Mail size={16} /> contact@valdus.co.th</a>
          </div>
        </div>
        <div className="shell footer-bottom reveal-on">
          <p>© 2026 VALDUS INTERACTIVE CO., LTD. All rights reserved.</p>
          <p className="footer-legal">
            <a href="https://namecard.headarcode.com/" target="_blank" rel="noopener noreferrer">นามบัตรดิจิทัล</a>
            <span>|</span>
            <a href="https://hr.valdus.co.th/about" target="_blank" rel="noopener noreferrer">เกี่ยวกับเรา</a>
            <span>|</span>
            <a href="https://hr.valdus.co.th/contact" target="_blank" rel="noopener noreferrer">ติดต่อ</a>
          </p>
        </div>
      </footer>
    </main>
  )
}
