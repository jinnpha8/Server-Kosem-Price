import React, { useEffect, useRef, useState } from 'react'
import {
  Box,
  CalendarClock,
  Check,
  ChevronRight,
  Circle,
  Cloud,
  Container,
  Database,
  FileText,
  HardDrive,
  Infinity as InfinityIcon,
  Mail,
  Layers,
  Radio,
  Plug,
  MapPin,
  Menu,
  Phone,
  Printer,
  Server,
  ShieldCheck,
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
  'ค่าบริการ Server Infrastructure ไม่รวมค่าบำรุงรักษาและดูแลแอปพลิเคชัน (M/A)',
  'การรับประกันข้อบกพร่องจากการพัฒนาให้เป็นไปตามขอบเขตและระยะเวลาที่ระบุในเอกสารส่งมอบงานเดิม',
  'ไม่รวมค่าพัฒนาหรือปรับปรุงฟังก์ชันเพิ่มเติมของแอปพลิเคชัน',
  'อัตราค่าบริการอาจเปลี่ยนแปลงตามทรัพยากรที่ใช้ รูปแบบการใช้งาน และต้นทุนของผู้ให้บริการโครงสร้างพื้นฐาน โดยจะแจ้งให้ลูกค้าทราบล่วงหน้า',
]

const nav = [
  { href: '#top', label: 'ภาพรวม' },
  { href: '#pricing', label: 'ค่าบริการ' },
  { href: '#included', label: 'บริการที่รวม' },
  { href: '#architecture', label: 'โครงสร้างระบบ' },
  { href: '/quotation', label: 'ใบเสนอราคา' },
]

const fmt = (n) => new Intl.NumberFormat('th-TH').format(n)
const fmt2 = (n) => new Intl.NumberFormat('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)
const WORK_DAYS = 22
const REDEPLOY_PRICE = 14485
const SMTP_PRICE = 4200
const SMTP_EMAIL_QUOTA = 50000
const MONTHLY_RECURRING = BASE_PRICE + SMTP_PRICE
const FIRST_MONTH_SUBTOTAL = REDEPLOY_PRICE + MONTHLY_RECURRING
const VAT_AMOUNT = Math.round(FIRST_MONTH_SUBTOTAL * 0.07 * 100) / 100
const FIRST_MONTH_TOTAL = FIRST_MONTH_SUBTOTAL + VAT_AMOUNT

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

function Brand({ href = '#top' }) {
  return (
    <a className="brand" href={href} aria-label="VALDUS Live Streaming Infrastructure">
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

function LandingPage() {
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
            <a href="/quotation">ใบเสนอราคา</a>
            <span>|</span>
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

const quoteIncluded = [
  'ตรวจสอบโครงสร้างและความพร้อมของระบบแอปพลิเคชันเดิม',
  'จัดเตรียมและตั้งค่าสภาพแวดล้อมบน Server ใหม่',
  'ติดตั้งและกำหนดค่าระบบฐานข้อมูล',
  'ติดตั้งและเผยแพร่ Backend, API และ Frontend',
  'กำหนดค่าการเชื่อมต่อ Domain, DNS และ SSL Certificate',
  'ตั้งค่าความปลอดภัยและสิทธิ์การเข้าถึงเบื้องต้น',
  'ทดสอบการทำงานและการเชื่อมต่อของระบบ',
  'นำระบบขึ้นใช้งานจริง (Production Deployment)',
  'ส่งมอบระบบภายหลังดำเนินการแล้วเสร็จ',
]

const serverEnvironments = [
  {
    code: 'UAT',
    title: 'Server UAT',
    description: 'เครื่องทดสอบสำหรับทดลองใช้งาน ตรวจสอบความถูกต้อง และยืนยันความพร้อมของระบบก่อนเปิดให้บริการจริง',
    specs: [
      ['CPU', '2 vCPU'],
      ['RAM', '4 GB'],
      ['พื้นที่จัดเก็บข้อมูล', '100 GB'],
    ],
  },
  {
    code: 'PRODUCTION',
    title: 'Server Production',
    description: 'เครื่องใช้งานจริงสำหรับจัดเก็บรูปภาพไก่ บันทึกข้อมูลในระบบ และเรียกดูรูปภาพย้อนหลัง',
    specs: [
      ['CPU', '4 vCPU'],
      ['RAM', '16 GB'],
      ['พื้นที่จัดเก็บข้อมูล', '300 GB'],
    ],
  },
]

const serverBenefits = [
  'พื้นที่สำหรับจัดเก็บรูปภาพไก่และข้อมูลภายในระบบ',
  'รองรับการอัปโหลดและเรียกดูรูปภาพย้อนหลังภายในขนาดพื้นที่ที่กำหนด',
  'แยกเครื่องทดสอบออกจากเครื่องใช้งานจริงอย่างชัดเจน',
  'ทีมงานดูแล Server และตรวจสอบการทำงานของระบบ',
  'ตรวจสอบและแก้ไขปัญหาที่เกี่ยวข้องกับ Server',
  'ให้คำแนะนำเมื่อจำเป็นต้องเพิ่มพื้นที่จัดเก็บข้อมูลหรือขยายกำลังเครื่อง',
]

// ข้อมูลเอกสาร: เว้นว่างไว้ = ไม่แสดงในหน้า กรอกเมื่อพร้อม
const QUOTE_META = {
  number: '',           // เลขที่เอกสาร เช่น 'QT-2569-001'
  issuedDate: '4 ธ.ค. 2569',
  validUntil: '',       // ราคามีผลถึง เช่น '3 ม.ค. 2570'
  customer: 'บริษัท โพเทนเชียล เทคโนโลยี จำกัด',         // ชื่อลูกค้า
  paymentTerms: 'ชำระเงินก่อนเริ่มดำเนินการ',    // เงื่อนไขการชำระเงิน
}
const MA_END_DATE = '26 ก.ย. 2569'  // วันที่ระยะ M/A สิ้นสุด เช่น '30 พ.ย. 2569'
const DELIVERY_DATE = '26 มี.ค. 2569' // วันส่งมอบระบบเดิม ใช้นับรับประกัน 1 ปี

const projectStatuses = [
  { label: 'ส่งมอบระบบเดิม', value: 'เรียบร้อยแล้ว', tone: 'complete' },
  { label: 'ระยะเวลาบำรุงรักษา (M/A)', value: MA_END_DATE ? `สิ้นสุดแล้ว เมื่อวันที่ ${MA_END_DATE}` : 'สิ้นสุดแล้ว', tone: 'expired' },
  { label: 'Server เดิม', value: 'หมดอายุ', tone: 'expired' },
  { label: 'แนวทางดำเนินการ', value: 'เลือกใช้ Server ตามข้อเสนอของบริษัท หรือจัดหา Server เอง', tone: 'next' },
  { label: 'กรณีจัดหา Server เอง', value: 'ค่า Re-deployment เป็นไปตามใบเสนอราคานี้ ส่วนค่า Server Infrastructure รายเดือนใช้เฉพาะกรณีเลือก Server ของบริษัท', tone: 'next' },
  { label: 'การติดตั้งระบบ', value: 'เริ่ม Re-deployment เมื่อได้รับ Server และข้อมูลครบถ้วน แล้วเสร็จภายใน 4 วันทำการ', tone: 'next' },
]

const postDeliveryRecords = [
  {
    task: 'Deploy ระบบใหม่เนื่องจาก Server ขาดอายุ',
    status: 'รออนุมัติ',
    date: '4 ธ.ค. 2569',
    action: 'ยืนยันใบเสนอราคา จัดเตรียม Server และส่งมอบข้อมูลที่จำเป็นต่อการติดตั้ง',
    cost: `${fmt2(REDEPLOY_PRICE)} บาท`,
  },
]

const QUOTATION_ACCESS_HASH = '451cdf191f2ab5f25ccfc70c772ceae53bdf3252ad0a4f03bf2e82d242e75ada'
const QUOTATION_ACCESS_SESSION = 'valdus-quotation-access'

async function hashAccessCode(value) {
  const bytes = new TextEncoder().encode(value)
  const digest = await window.crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

function QuotationAccessGate({ onUnlock }) {
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setPending(true)

    try {
      const codeHash = await hashAccessCode(code)
      if (codeHash !== QUOTATION_ACCESS_HASH) {
        setError('รหัสไม่ถูกต้อง กรุณาตรวจสอบและลองอีกครั้ง')
        setCode('')
        return
      }

      window.sessionStorage.setItem(QUOTATION_ACCESS_SESSION, 'granted')
      onUnlock()
    } catch {
      setError('ไม่สามารถตรวจสอบรหัสได้ กรุณาลองใหม่อีกครั้ง')
    } finally {
      setPending(false)
    }
  }

  return (
    <main className="quotation-access-page">
      <Ambient />
      <div className="shell quotation-access-shell">
        <header className="quotation-access-header">
          <Brand href="/#top" />
          <span>SECURE DOCUMENT</span>
        </header>

        <section className="quotation-access-main" aria-labelledby="quotation-access-title">
          <div className="quotation-access-copy">
            <p className="eyebrow">VALDUS INTERACTIVE</p>
            <h1 id="quotation-access-title">ใบเสนอราคา<br />Live Streaming</h1>
            <p>เอกสารนี้จำกัดการเข้าถึงสำหรับผู้รับใบเสนอราคา กรุณากรอกรหัสที่ได้รับจากบริษัทเพื่อเปิดดูรายละเอียด</p>
          </div>

          <form className="quotation-access-form" onSubmit={handleSubmit}>
            <ShieldCheck size={32} strokeWidth={1.35} aria-hidden="true" />
            <span className="access-form-label">ยืนยันสิทธิ์การเข้าถึง</span>
            <label htmlFor="quotation-access-code">รหัสเปิดเอกสาร</label>
            <input
              id="quotation-access-code"
              type="password"
              value={code}
              onChange={(event) => setCode(event.target.value)}
              autoComplete="off"
              autoFocus
              required
              aria-describedby={error ? 'quotation-access-error' : undefined}
            />
            {error && <p id="quotation-access-error" className="quotation-access-error" role="alert">{error}</p>}
            <button type="submit" disabled={pending || !code}>{pending ? 'กำลังตรวจสอบ…' : 'เปิดใบเสนอราคา'}</button>
          </form>
        </section>

        <footer className="quotation-access-footer">
          <span>VALDUS INTERACTIVE CO., LTD.</span>
          <span>เอกสารสำหรับผู้รับที่ได้รับอนุญาตเท่านั้น</span>
        </footer>
      </div>
    </main>
  )
}

const handoverItems = [
  { title: 'ส่งมอบระบบเวอร์ชันล่าสุด', detail: 'ได้ดำเนินการส่งมอบงานระบบล่าสุดให้แก่ลูกค้าเรียบร้อยแล้ว' },
  { title: 'อบรมการใช้งานระบบ (Training)', detail: 'ได้ดำเนินการอบรมและอธิบายแนวทางการใช้งานระบบแก่ผู้เกี่ยวข้องแล้ว' },
  { title: 'ส่งมอบคู่มือการใช้งาน', detail: 'ได้จัดส่งคู่มือและข้อมูลประกอบการใช้งานระบบเรียบร้อยแล้ว' },
]

const handoverAccessItems = [
  ['Domain และ GoDaddy', 'ส่งมอบข้อมูลที่เกี่ยวข้องแล้ว'],
  ['ต่ออายุชื่อโดเมน kosemapp.com', 'ดำเนินการและส่งมอบเรียบร้อยแล้ว'],
  ['System Email', 'ส่งมอบข้อมูลที่เกี่ยวข้องแล้ว'],
  ['Apple Developer', 'ส่งมอบข้อมูลที่เกี่ยวข้องแล้ว'],
  ['Android Developer', 'ส่งมอบข้อมูลที่เกี่ยวข้องแล้ว'],
  ['Melon', 'ส่งมอบข้อมูลที่เกี่ยวข้องแล้ว'],
]

function HandoverPage() {
  useEffect(() => {
    document.title = 'สรุปการส่งมอบงานระบบ KOSEM | VALDUS Interactive'
  }, [])

  return (
    <main className="handover-page">
      <Ambient />
      <header className="handover-nav">
        <div className="shell handover-nav-inner">
          <Brand href="/#top" />
          <div>
            <a href="/quotation">กลับหน้าใบเสนอราคา</a>
            <button type="button" onClick={() => window.print()}><Printer size={18} />พิมพ์ / บันทึก PDF</button>
          </div>
        </div>
      </header>

      <article className="shell handover-sheet">
        <header className="handover-title">
          <div>
            <p className="eyebrow">PROJECT HANDOVER RECORD</p>
            <h1>สรุปการส่งมอบงานระบบ KOSEM</h1>
            <p>เอกสารยืนยันรายการที่บริษัทได้ดำเนินการ ส่งมอบ และอบรมให้แก่ลูกค้าแล้ว</p>
          </div>
          <dl>
            <div><dt>โครงการ</dt><dd>Application KOSEM</dd></div>
            <div><dt>สถานะ</dt><dd>ส่งมอบงานล่าสุดแล้ว</dd></div>
            <div><dt>วันที่จัดทำ</dt><dd>8 ธันวาคม 2569</dd></div>
          </dl>
        </header>

        <section className="handover-section handover-completed" aria-labelledby="handover-completed-title">
          <div className="handover-section-title">
            <span>01</span>
            <div><p>COMPLETED</p><h2 id="handover-completed-title">รายการที่ดำเนินการแล้ว</h2></div>
          </div>
          <ol>
            {handoverItems.map((item) => (
              <li key={item.title}>
                <span className="handover-check"><Check size={17} strokeWidth={2} /></span>
                <div><strong>{item.title}</strong><p>{item.detail}</p></div>
              </li>
            ))}
          </ol>
        </section>

        <section className="handover-section handover-access" aria-labelledby="handover-access-title">
          <div className="handover-section-title">
            <span>02</span>
            <div><p>ACCESS & SERVICES</p><h2 id="handover-access-title">ระบบและข้อมูลที่ได้ส่งมอบ</h2></div>
          </div>
          <ul>
            {handoverAccessItems.map(([name, status]) => (
              <li key={name}>
                <span className="handover-access-name"><i><Check size={15} strokeWidth={2.4} /></i>{name}</span>
                <strong>{status}</strong>
              </li>
            ))}
          </ul>
        </section>

        <aside className="handover-security-note">
          <ShieldCheck size={19} strokeWidth={1.5} />
          <p>เพื่อความปลอดภัย เอกสารฉบับนี้ไม่แสดงรหัสผ่าน รหัส OTP รหัสยืนยัน หรือข้อมูลสำหรับเข้าสู่ระบบ หากต้องส่งมอบข้อมูลลับเพิ่มเติม กรุณาดำเนินการผ่านช่องทางที่ปลอดภัย</p>
        </aside>

        <section className="handover-signatures" aria-label="การลงนามรับทราบ">
          <div><span>ผู้ส่งมอบงาน</span><i /><small>บริษัท วัลดัส อินเตอร์แอคทีฟ จำกัด</small></div>
          <div><span>ผู้รับมอบงาน / ผู้รับทราบ</span><i /><small>ลงนามและวันที่</small></div>
        </section>
      </article>
    </main>
  )
}

function QuoteCapacitySelector() {
  const [selectedTier, setSelectedTier] = useState(0)
  const selected = tiers[selectedTier]
  const progress = (selectedTier / (tiers.length - 1)) * 100

  return (
    <section className="q3-shell q3-section q3-capacity-selector" id="capacity">
      <p className="q3-kicker">CAPACITY EXPANSION</p>
      <h2>ขยายจำนวนผู้ชมเมื่อพร้อม</h2>
      <p className="q3-section-lead">เริ่มต้นที่ 400 คน และเพิ่มความสามารถของระบบได้ตามจำนวนผู้ชมที่ต้องการ</p>

      <div className="q3-capacity-control">
        <div className="q3-capacity-readout" aria-live="polite"><strong>{fmt(selected.viewers)}</strong><span>ผู้ชมพร้อมกันสูงสุด</span></div>
        <input
          type="range"
          min="0"
          max={tiers.length - 1}
          step="1"
          value={selectedTier}
          onChange={(event) => setSelectedTier(Number(event.target.value))}
          aria-label="เลือกจำนวนผู้ชมพร้อมกันสูงสุด"
          aria-valuetext={`${fmt(selected.viewers)} คน`}
          style={{ '--capacity-progress': `${progress}%` }}
        />
        <div className="q3-capacity-options">
          {tiers.map((tier, index) => <button type="button" key={tier.viewers} className={index === selectedTier ? 'is-active' : ''} onClick={() => setSelectedTier(index)}>{fmt(tier.viewers)}<small> คน</small></button>)}
        </div>
      </div>

      <table className="q3-data-table q3-capacity-price-table">
        <tbody>
          <tr><td>ผู้ชมพร้อมกันสูงสุด</td><td><strong>{fmt(selected.viewers)} คน</strong></td></tr>
          <tr><td>ค่าใช้จ่ายเพิ่มเติมต่อเดือน</td><td><strong>{selected.extra ? `${fmt2(selected.extra)} บาท` : '0.00 บาท'}</strong></td></tr>
          <tr><td>ค่าบริการ Server รวมต่อเดือน</td><td><strong>{fmt2(selected.total)} บาท</strong></td></tr>
          <tr><td>ค่าเพิ่มกรณีเปิดเฉพาะวันที่ถ่ายทอดสด</td><td><strong>{selected.extra ? `ประมาณ ${fmt2(selected.extra / WORK_DAYS)} บาท / วัน` : 'รวมในค่าบริการพื้นฐาน'}</strong></td></tr>
        </tbody>
      </table>
      <p className="q3-capacity-footnote">กรณีเพิ่มความจุเฉพาะวันที่ถ่ายทอดสด กรุณาแจ้งทีมงานล่วงหน้าก่อนวันใช้งาน · ราคาไม่รวมภาษีมูลค่าเพิ่ม 7%</p>
    </section>
  )
}

function QuotationRedesign() {
  return (
    <main className="quote-v3" id="top">
      <header className="q3-nav">
        <div className="q3-shell q3-nav-inner">
          <Brand href="#top" />
          <nav aria-label="เมนูใบเสนอราคา">
            <a href="#price">ราคา</a>
            <a href="#capacity">ขยายผู้ชม</a>
            <a href="#scope">ขอบเขตงาน</a>
            <a href="#system">ระบบในขอบเขต</a>
          </nav>
          <button type="button" onClick={() => window.print()}><Printer size={19} />พิมพ์ / PDF</button>
        </div>
      </header>

      <section className="q3-shell q3-hero">
        <p className="q3-kicker">OFFICIAL QUOTATION</p>
        <h1>ใบเสนอราคา<br />Re-deployment ระบบ KOSEM</h1>
        <p className="q3-lead">ข้อเสนอค่าดำเนินการนำระบบ KOSEM Live Streaming กลับมาติดตั้งบน Server Infrastructure ใหม่ พร้อมทดสอบและเปิดให้บริการจริง</p>
        <div className="q3-current"><Circle size={11} fill="currentColor" /><span>สถานะปัจจุบัน</span><strong>ระบบเดิมส่งมอบแล้ว · Server เดิมหมดอายุ</strong></div>
        <dl className="q3-meta">
          <div><dt>เสนอราคาแก่</dt><dd>{QUOTE_META.customer}</dd></div>
          <div><dt>วันที่ออกเอกสาร</dt><dd>{QUOTE_META.issuedDate}</dd></div>
          <div><dt>เงื่อนไขการชำระเงิน</dt><dd>{QUOTE_META.paymentTerms}</dd></div>
        </dl>
      </section>

      <section className="q3-shell q3-section q3-pricing" id="price">
        <p className="q3-kicker">PRICE SUMMARY</p>
        <h2>รายการเสนอราคา</h2>
        <p className="q3-section-lead">ค่าดำเนินการครั้งเดียวและค่าบริการ Server รายเดือนสำหรับระบบ KOSEM</p>

        <div className="q3-price-list">
          <article>
            <span>ค่าติดตั้งระบบครั้งเดียว</span>
            <strong>{fmt2(REDEPLOY_PRICE)} <small>บาท</small></strong>
            <p>Re-deployment ระบบเดิมบน Server Infrastructure ใหม่ · ระยะดำเนินการ 4 วันทำการ</p>
            <details className="q3-price-details">
              <summary>ดูรายละเอียดค่าติดตั้ง <ChevronRight size={20} /></summary>
              <ul>
                <li>ตรวจสอบโครงสร้างและความพร้อมของระบบเดิม</li>
                <li>จัดเตรียม Server และติดตั้งระบบฐานข้อมูล</li>
                <li>ติดตั้ง Backend, API และ Frontend</li>
                <li>กำหนดค่า Domain, DNS, SSL และความปลอดภัยเบื้องต้น</li>
                <li>ทดสอบระบบและนำขึ้นใช้งานจริง</li>
              </ul>
            </details>
          </article>
          <article>
            <span>ค่าบริการ Server Infrastructure</span>
            <strong>{fmt(BASE_PRICE)} <small>บาท / เดือน</small></strong>
            <p>รองรับผู้ชมพร้อมกันสูงสุด 400 คน · เดือนแรกและเดือนถัดไป</p>
            <details className="q3-price-details">
              <summary>ดูรายละเอียด Server <ChevronRight size={20} /></summary>
              <ul>
                <li>Server สำหรับการทำงานของระบบ KOSEM</li>
                <li>Docker Containers และระบบฐานข้อมูล</li>
                <li>CDN ตามจำนวนผู้ชมที่กำหนด</li>
                <li>ถ่ายทอดสดได้ไม่จำกัดจำนวนครั้ง</li>
                <li>รองรับการขยายจำนวนผู้ชมในอนาคต</li>
              </ul>
            </details>
          </article>
          <article>
            <span>ค่าบริการ SMTP</span>
            <strong>{fmt(SMTP_PRICE)} <small>บาท / เดือน</small></strong>
            <p>บริการส่งอีเมลผ่านระบบของบริษัท รองรับสูงสุด {fmt(SMTP_EMAIL_QUOTA)} อีเมลต่อเดือน</p>
            <details className="q3-price-details">
              <summary>ดูรายละเอียด SMTP <ChevronRight size={20} /></summary>
              <ul>
                <li>ใช้งานบริการ SMTP ที่บริษัทจัดเตรียมและดูแล</li>
                <li>รองรับปริมาณการส่งสูงสุด {fmt(SMTP_EMAIL_QUOTA)} อีเมลต่อเดือน</li>
                <li>คิดค่าบริการเป็นรายเดือน เดือนละ {fmt(SMTP_PRICE)} บาท</li>
                <li>หากต้องการเพิ่มปริมาณการส่ง จะประเมินและเสนอราคาก่อนดำเนินการ</li>
              </ul>
            </details>
          </article>
        </div>

        <div className="q3-total">
          <span>ยอดเริ่มใช้งานเดือนแรก</span>
          <strong>{fmt2(FIRST_MONTH_SUBTOTAL)} <small>บาท</small></strong>
          <dl className="q3-total-breakdown">
            <div><dt>Re-deployment</dt><dd>{fmt2(REDEPLOY_PRICE)} บาท</dd></div>
            <div><dt>Server Infrastructure เดือนแรก</dt><dd>{fmt2(BASE_PRICE)} บาท</dd></div>
            <div><dt>SMTP เดือนแรก</dt><dd>{fmt2(SMTP_PRICE)} บาท</dd></div>
            <div className="is-subtotal"><dt>รวมก่อนภาษีมูลค่าเพิ่ม</dt><dd>{fmt2(FIRST_MONTH_SUBTOTAL)} บาท</dd></div>
            <div><dt>ภาษีมูลค่าเพิ่ม 7%</dt><dd>{fmt2(VAT_AMOUNT)} บาท</dd></div>
            <div className="is-grand-total"><dt>ยอดชำระเดือนแรก</dt><dd>{fmt2(FIRST_MONTH_TOTAL)} บาท</dd></div>
            <div className="is-next-month"><dt>เดือนถัดไป: Server + SMTP</dt><dd>{fmt2(MONTHLY_RECURRING)} บาท / เดือน</dd></div>
          </dl>
          <p>ค่าใช้จ่ายเดือนถัดไปยังไม่รวมภาษีมูลค่าเพิ่ม 7%</p>
        </div>
        <p className="q3-note">ค่าบริการ Server Infrastructure ไม่รวมค่าบำรุงรักษาและดูแลแอปพลิเคชัน (M/A)</p>
      </section>

      <QuoteCapacitySelector />

      <section className="q3-shell q3-section" id="scope">
        <p className="q3-kicker">SCOPE OF WORK</p>
        <h2>ลำดับการดำเนินงาน</h2>
        <p className="q3-section-lead">เริ่มดำเนินการเมื่อได้รับ Server และข้อมูลที่จำเป็นครบถ้วน</p>
        <ol className="q3-timeline">
          {quoteIncluded.map((item, index) => (
            <li key={item}><span>{String(index + 1).padStart(2, '0')}</span><strong>{item}</strong></li>
          ))}
        </ol>
      </section>

      <section className="q3-shell q3-section q3-showcase">
        <p className="q3-kicker">SYSTEM IN SCOPE</p>
        <h2>ระบบ KOSEM Live Streaming</h2>
        <p className="q3-section-lead">หน้าจอของระบบที่อยู่ในขอบเขตการ Re-deployment ตามใบเสนอราคาฉบับนี้</p>
        <div className="q3-phones" aria-label="ตัวอย่างหน้าจอแอปพลิเคชัน">
          <figure><img src="/app/login.png" alt="หน้าลงชื่อเข้าใช้ระบบ KOSEM" /><figcaption>ลงชื่อเข้าใช้</figcaption></figure>
          <figure><img src="/app/home.png" alt="หน้าชุมชนและโพสต์ระบบ KOSEM" /><figcaption>ชุมชนและโพสต์</figcaption></figure>
          <figure><img src="/app/live.png" alt="หน้าถ่ายทอดสดระบบ KOSEM" /><figcaption>ถ่ายทอดสด</figcaption></figure>
        </div>
      </section>

      <section className="q3-shell q3-section" id="system">
        <p className="q3-kicker">SERVER ENVIRONMENT</p>
        <h2>โครงสร้าง Server ที่จัดเตรียม</h2>
        <p className="q3-section-lead">แยกเครื่องทดสอบออกจากเครื่องใช้งานจริง เพื่อลดผลกระทบต่อผู้ใช้งาน</p>
        <div className="q3-server-list">
          {serverEnvironments.map((environment) => (
            <article key={environment.code}>
              <div><span>{environment.code}</span><h3>{environment.title}</h3><p>{environment.description}</p></div>
              <table className="q3-data-table q3-spec-table">
                <thead><tr><th>ทรัพยากร</th><th>ขนาดที่จัดเตรียม</th></tr></thead>
                <tbody>{environment.specs.map(([label, value]) => <tr key={label}><td>{label}</td><td><strong>{value}</strong></td></tr>)}</tbody>
              </table>
            </article>
          ))}
        </div>
        <div className="q3-capacity"><Users size={26} /><div><span>PLANNED CAPACITY</span><strong>วางแผนรองรับผู้ใช้งานพร้อมกันสูงสุด 10,000 คน</strong><p>จำนวนที่รองรับได้จริงขึ้นอยู่กับรูปแบบการใช้งาน ผลการทดสอบ และคุณภาพอินเทอร์เน็ต</p></div></div>
      </section>

      <section className="q3-shell q3-section" id="handover">
        <p className="q3-kicker">PROJECT HANDOVER</p>
        <h2>รายการที่ส่งมอบเรียบร้อยแล้ว</h2>
        <p className="q3-section-lead">งานส่วนนี้ดำเนินการเสร็จสิ้นแล้วและไม่ใช่งานที่เสนอราคาใหม่</p>
        <div className="q3-table-wrap">
          <table className="q3-data-table q3-handover-table">
            <thead><tr><th>รายการ</th><th>รายละเอียด</th><th>สถานะ</th></tr></thead>
            <tbody>
              {handoverItems.map((item) => <tr key={item.title}><td><strong>{item.title}</strong></td><td>{item.detail}</td><td><span className="q3-done"><Check size={16} />เรียบร้อยแล้ว</span></td></tr>)}
              {handoverAccessItems.map(([name, status]) => <tr key={name}><td><strong>{name}</strong></td><td>{status}</td><td><span className="q3-done"><Check size={16} />เรียบร้อยแล้ว</span></td></tr>)}
            </tbody>
          </table>
        </div>
      </section>

      <section className="q3-shell q3-section">
        <p className="q3-kicker">CURRENT STATUS & NEXT STEP</p>
        <h2>สถานะและสิ่งที่ต้องดำเนินการต่อ</h2>
        <div className="q3-table-wrap">
          <table className="q3-data-table q3-status-table">
            <thead><tr><th>รายการ</th><th>สถานะ / แนวทางดำเนินการ</th></tr></thead>
            <tbody>
              {projectStatuses.map((item) => <tr key={item.label} className={`is-${item.tone}`}><td><span className="q3-status-icon">{item.tone === 'complete' ? <Check size={17} /> : item.tone === 'expired' ? <X size={17} /> : <ChevronRight size={17} />}</span><strong>{item.label}</strong></td><td>{item.value}</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>

      <section className="q3-shell q3-section q3-ma">
        <p className="q3-kicker">OPTIONAL MAINTENANCE</p>
        <h2>บริการดูแลระบบ (M/A)</h2>
        <p className="q3-section-lead">บริการดูแลตัวแอปพลิเคชันหลังเปิดใช้งาน เพื่อให้ระบบทำงานต่อเนื่องและมีทีมเทคนิคช่วยตรวจสอบเมื่อเกิดปัญหา</p>
        <div className="q3-ma-scope">
          <h3>สิ่งที่ได้รับตลอดระยะเวลา 12 เดือน</h3>
          <ul>
            <li><Check size={18} /><span><strong>ตรวจสอบการทำงานของแอปพลิเคชัน</strong> ครอบคลุม Frontend, Backend, API และฐานข้อมูล</span></li>
            <li><Check size={18} /><span><strong>วิเคราะห์และแก้ไขเหตุขัดข้อง</strong> ที่เกิดจากการทำงานของระบบเดิม</span></li>
            <li><Check size={18} /><span><strong>ดูแลการเชื่อมต่อระบบ</strong> เช่น Domain, SSL, SMTP และบริการภายนอกที่เกี่ยวข้อง</span></li>
            <li><Check size={18} /><span><strong>อัปเดตด้านเทคนิคที่จำเป็น</strong> เพื่อความปลอดภัยและความเข้ากันได้ของระบบ</span></li>
            <li><Check size={18} /><span><strong>ช่วยตรวจสอบข้อมูลสำรองและการกู้คืน</strong> ตามข้อมูลสำรองที่มีอยู่</span></li>
            <li><Check size={18} /><span><strong>ให้คำปรึกษาด้านการใช้งานและการขยายระบบ</strong> เมื่อจำนวนผู้ใช้หรือปริมาณข้อมูลเพิ่มขึ้น</span></li>
          </ul>
          <p className="q3-ma-exclusion"><strong>ไม่รวม:</strong> งานพัฒนาฟีเจอร์ใหม่ การเปลี่ยนแปลงนอกขอบเขตเดิม ค่าบริการ Server, SMTP และบริการจากผู้ให้บริการภายนอก</p>
        </div>
        <div className="q3-ma-price"><strong>300,000.00 <small>บาท / ปี</small></strong><span>เฉลี่ย 25,000.00 บาท / เดือน</span></div>
      </section>

      <section className="q3-shell q3-section q3-conditions">
        <p className="q3-kicker">SERVICE CONDITIONS</p>
        <h2>เงื่อนไขสำคัญ</h2>
        <ul>
          <li>การติดตั้งระบบใหม่จากกรณี Server เดิมหมดอายุ ไม่ถือเป็นข้อบกพร่องจากการพัฒนาระบบเดิม</li>
          <li>ข้อบกพร่องจากงานพัฒนาเดิมที่ยังอยู่ในระยะรับประกัน จะดำเนินการแก้ไขโดยไม่คิดค่าใช้จ่าย</li>
          <li>งานพัฒนาเพิ่มเติมหรือการเปลี่ยนแปลงนอกขอบเขตเดิม จะเสนอราคาแยกก่อนดำเนินการ</li>
          <li>การกู้คืนข้อมูลขึ้นอยู่กับความพร้อมของข้อมูลสำรองและการเข้าถึง Server เดิม</li>
        </ul>
      </section>

      <footer className="q3-footer">
        <div className="q3-shell"><Brand href="#top" /><p>บริษัท วัลดัส อินเตอร์แอคทีฟ จำกัด · 061-493-5625 · contact@valdus.co.th</p></div>
      </footer>
    </main>
  )
}

function QuotationPage() {
  const [hasAccess, setHasAccess] = useState(() => window.sessionStorage.getItem(QUOTATION_ACCESS_SESSION) === 'granted')

  useEffect(() => {
    const robots = document.querySelector('meta[name="robots"]')
    const previous = robots?.getAttribute('content')
    robots?.setAttribute('content', 'noindex, nofollow')
    return () => { if (robots && previous) robots.setAttribute('content', previous) }
  }, [])

  useEffect(() => {
    const previous = document.title
    document.title = hasAccess
      ? 'ใบเสนอราคา Re-deployment ระบบ Live Streaming | VALDUS Interactive'
      : 'เข้าสู่เอกสารใบเสนอราคา | VALDUS Interactive'
    return () => { document.title = previous }
  }, [hasAccess])

  useEffect(() => {
    if (!hasAccess) return undefined

    const targets = document.querySelectorAll(
      '.quotation-page .quote-hero, .quotation-page .quote-summary, .quotation-page .quote-grand-total, .quotation-page .quote-project-status, .quotation-page .quote-section, .quotation-page .quote-footer-inner',
    )
    targets.forEach((el) => el.classList.add('reveal'))
    const io = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in')
          io.unobserve(entry.target)
        }
      }),
      { threshold: 0.08, rootMargin: '0px 0px -7% 0px' },
    )
    targets.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [hasAccess])

  if (!hasAccess) return <QuotationAccessGate onUnlock={() => setHasAccess(true)} />
  return <QuotationRedesign />

  if (false) return (
    <main className="quotation-page proposal-v2" id="top">
      <Ambient />
      <header className="quote-header">
        <div className="shell quote-nav">
          <Brand href="/#top" />
          <nav className="proposal-nav" aria-label="เมนูใบเสนอราคา">
            <a href="#overview">ภาพรวมโครงการ</a>
            <a href="#scope">ขอบเขตงาน</a>
            <a href="#system">สถาปัตยกรรมระบบ</a>
            <a href="#pricing">ราคาและเงื่อนไข</a>
            <a href="#handover">รายการส่งมอบ</a>
          </nav>
          <div className="quote-actions"><button type="button" onClick={() => window.print()}><Printer size={17} />พิมพ์ / บันทึก PDF</button></div>
        </div>
      </header>

      <section className="quote-opening-slide quote-screen" id="overview">
        <div className="shell quote-hero">
          <div className="proposal-hero-copy">
            <p className="eyebrow">QUOTATION</p>
            <h1><span>ใบเสนอราคา</span><strong>Re-deployment</strong><span>ระบบ Live Streaming</span></h1>
            <p className="quote-intro">จัดหา Server รายใหม่ จัดเตรียมโครงสร้างพื้นฐาน และนำระบบเดิมกลับมาติดตั้งเพื่อเปิดให้บริการอีกครั้ง</p>
            <div className="quote-status">
              <FileText size={22} strokeWidth={1.4} />
              <span>ขอบเขตใบเสนอราคา</span>
              <strong>Re-deployment + Server Infrastructure</strong>
            </div>
          </div>
          <div className="proposal-visual" aria-hidden="true"><i /><i /><i /><span /></div>
        </div>

        <dl className="shell quote-meta" aria-label="ข้อมูลเอกสาร">
          {[
            ['เลขที่เอกสาร', QUOTE_META.number],
            ['วันที่ออกเอกสาร', QUOTE_META.issuedDate],
            ['ราคามีผลถึง', QUOTE_META.validUntil],
            ['เสนอราคาแก่', QUOTE_META.customer],
            ['เงื่อนไขการชำระเงิน', QUOTE_META.paymentTerms],
          ].filter(([, v]) => v).map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </section>

      <section className="shell quote-summary" id="scope" aria-labelledby="quote-summary-title">
        <div className="quote-service">
          <p className="eyebrow">ONE-TIME SERVICE</p>
          <h2 id="quote-summary-title">ค่าดำเนินการติดตั้งระบบแบบครั้งเดียว</h2>
          <div className="quote-main-line">
            <span>Re-deployment Service</span>
            <small>นำระบบเดิมกลับมาติดตั้งบน Server Infrastructure ใหม่</small>
            <strong className="quote-one-time-cost"><span>{fmt2(REDEPLOY_PRICE)}</span><small>บาท</small></strong>
            <small className="quote-delivery-time"><CalendarClock size={15} /> ระยะดำเนินการ 4 วันทำการ</small>
          </div>
          <p className="scope-label">ลำดับการดำเนินงาน</p>
          <ul className="quote-included">
            {quoteIncluded.map((item) => <li key={item}><span>{item}</span></li>)}
          </ul>
        </div>

        <aside className="quote-price" aria-label="ราคาค่าบริการ Server Infrastructure">
          <p className="eyebrow">SERVER INFRASTRUCTURE</p>
          <span className="quote-price-label">ค่าบริการตามรอบการใช้งาน</span>
          <div className="quote-price-number"><strong>{fmt(BASE_PRICE)}</strong><span>บาท / เดือน</span></div>
          <div className="quote-price-facts">
            <p><Users size={17} /> รองรับผู้ชมพร้อมกันสูงสุด 400 คน</p>
          </div>
        </aside>
      </section>

      <section className="shell quote-section quote-application-showcase" aria-labelledby="quote-showcase-title">
        <div className="quote-section-head">
          <div>
            <p className="eyebrow">APPLICATION SHOWCASE</p>
            <h2 id="quote-showcase-title">ตัวอย่างระบบที่ส่งมอบ</h2>
          </div>
          <p>ตัวอย่างหน้าลงชื่อเข้าใช้ หน้าชุมชนและโพสต์ และหน้าถ่ายทอดสดของระบบเดิมที่นำกลับมาติดตั้งบน Server Infrastructure ใหม่</p>
        </div>
        <figure className="quote-showcase-figure">
          <img
            src="/app/kosem-application-showcase.png"
            alt="ตัวอย่างแอปพลิเคชัน KOSEM FARM ประกอบด้วยหน้าลงชื่อเข้าใช้ หน้าชุมชนและโพสต์ และหน้าถ่ายทอดสด"
            width="1590"
            height="1000"
            loading="lazy"
          />
          <figcaption>ระบบเดิมของลูกค้าจะได้รับการติดตั้งและทดสอบการทำงานบนโครงสร้างพื้นฐานใหม่ก่อนเปิดให้บริการจริง</figcaption>
        </figure>
      </section>

      <section className="shell quote-grand-total" id="pricing" aria-labelledby="quote-total-title">
        <div className="quote-total-copy">
          <p className="eyebrow">COST SUMMARY</p>
          <h2 id="quote-total-title">สรุปค่าใช้จ่ายเริ่มใช้งานครั้งแรก</h2>
          <div className="quote-total-lines">
            <div><span>ค่าดำเนินการ Re-deployment (ครั้งเดียว)</span><strong>{fmt2(REDEPLOY_PRICE)} บาท</strong></div>
            <div><span>ค่าบริการ Server Infrastructure เดือนแรก</span><strong>{fmt2(BASE_PRICE)} บาท</strong></div>
            <div><span>ภาษีมูลค่าเพิ่ม 7%</span><strong>{fmt2(VAT_AMOUNT)} บาท</strong></div>
            <div><span>ยอดชำระเดือนแรก (รวมภาษีมูลค่าเพิ่ม)</span><strong>{fmt2(FIRST_MONTH_TOTAL)} บาท</strong></div>
            <div className="next-month"><span>เดือนถัดไป: ค่าบริการ Server Infrastructure (ยังไม่รวม VAT)</span><strong>{fmt2(BASE_PRICE)} บาท / เดือน</strong></div>
          </div>
        </div>
        <div className="quote-total-result">
          <span>ยอดรวมก่อนภาษีมูลค่าเพิ่ม (เดือนแรก)</span>
          <div className="quote-grand-total-price"><strong>{fmt2(FIRST_MONTH_SUBTOTAL)}</strong><span>บาท</span></div>
          <small>ยังไม่รวมภาษีมูลค่าเพิ่ม 7%</small>
        </div>
</section>

      <aside className="shell quote-exclusions" aria-label="รายการที่ไม่รวมในค่าบริการ">
        <span>หมายเหตุค่าบริการ</span>
        <p>ราคาทั้งหมดไม่รวมภาษีมูลค่าเพิ่ม 7%</p>
        <p>ค่าบริการ Server Infrastructure ไม่รวมค่าบำรุงรักษาและดูแลแอปพลิเคชัน (M/A)</p>
      </aside>

      <section className="shell quote-section quote-server-plan" id="system" aria-labelledby="quote-server-plan-title">
        <div className="quote-section-head server-plan-head">
          <div>
            <p className="eyebrow">SERVER ENVIRONMENT</p>
            <h2 id="quote-server-plan-title">โครงสร้าง Server ที่จัดเตรียมสำหรับระบบ</h2>
          </div>
          <p>แยกสภาพแวดล้อมสำหรับการทดสอบออกจากระบบที่เปิดให้บริการจริง เพื่อลดผลกระทบต่อการใช้งานของลูกค้า</p>
        </div>

        <div className="server-environment-grid">
          {serverEnvironments.map((environment) => (
            <article className="server-environment" key={environment.code}>
              <header>
                <Server size={26} strokeWidth={1.35} aria-hidden="true" />
                <div><span>{environment.code}</span><h3>{environment.title}</h3></div>
              </header>
              <p>{environment.description}</p>
              <dl>
                {environment.specs.map(([label, value]) => (
                  <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
            </article>
          ))}
        </div>

        <div className="server-capacity-note">
          <Users size={28} strokeWidth={1.35} aria-hidden="true" />
          <div>
            <span>PLANNED CAPACITY</span>
            <strong>วางแผนรองรับผู้ใช้งานพร้อมกันสูงสุด 10,000 คน</strong>
            <p>จำนวนที่รองรับได้จริงขึ้นอยู่กับรูปแบบการใช้งาน ผลการทดสอบประสิทธิภาพของระบบ และคุณภาพการเชื่อมต่ออินเทอร์เน็ต</p>
          </div>
        </div>

        <div className="server-benefits">
          <h3>สิ่งที่ลูกค้าจะได้รับ</h3>
          <ul>
            {serverBenefits.map((benefit) => <li key={benefit}><Check size={18} strokeWidth={1.7} aria-hidden="true" /><span>{benefit}</span></li>)}
          </ul>
        </div>
      </section>

      <section className="shell quote-section quote-ma-option" aria-labelledby="quote-ma-title">
        <div className="quote-ma-copy">
          <p className="eyebrow">OPTIONAL APPLICATION MAINTENANCE</p>
          <h2 id="quote-ma-title">ค่าบริการบำรุงรักษาและดูแลระบบ (M/A)</h2>
          <p>บริการทางเลือกสำหรับการดูแลระบบตลอดระยะเวลา 12 เดือน โดยไม่รวมอยู่ในยอดเริ่มใช้งานครั้งแรก</p>
        </div>
        <div className="quote-ma-price" aria-label="ค่าบริการ M/A 300,000 บาทต่อปี หรือเฉลี่ย 25,000 บาทต่อเดือน">
          <ShieldCheck size={28} strokeWidth={1.35} aria-hidden="true" />
          <strong>300,000.00 <small>บาท / ปี</small></strong>
          <span>เฉลี่ย 25,000.00 บาท / เดือน</span>
        </div>
      </section>

      <section className="shell quote-project-status" aria-labelledby="project-status-title">
        <div className="project-status-head">
          <p className="eyebrow">CURRENT PROJECT STATUS</p>
          <h2 id="project-status-title">สถานะโครงการปัจจุบัน</h2>
          <p>ระบบ Live Streaming ได้พัฒนาและส่งมอบเรียบร้อยแล้ว ปัจจุบันระยะ M/A สิ้นสุดลง และ Server เดิมหมดอายุโดยไม่ได้ต่ออายุ ลูกค้าสามารถเลือกใช้ Server ตามข้อเสนอของบริษัท หรือจัดหา Server เอง เพื่อดำเนินการ Re-deployment</p>
        </div>
        <ul className="status-checklist">
          {projectStatuses.map((item) => (
            <li className={`status-${item.tone}`} key={item.label}>
              <span className="status-mark" aria-hidden="true">
                {item.tone === 'complete' ? <Check size={18} strokeWidth={2.6} /> : item.tone === 'expired' ? <X size={17} strokeWidth={2.6} /> : <Circle size={9} strokeWidth={3} />}
              </span>
              <div>
                <strong>{item.label}</strong>
                <span>{item.value}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell quote-section quote-handover-summary" id="handover" aria-labelledby="quote-handover-title">
        <div className="quote-section-head">
          <div><p className="eyebrow">PROJECT HANDOVER</p><h2 id="quote-handover-title">รายการส่งมอบและสถานะการดำเนินงาน</h2></div>
          <p>สรุปรายการที่บริษัทได้ดำเนินการ ส่งมอบ และอบรมให้แก่ลูกค้าเรียบร้อยแล้ว</p>
        </div>

        <div className="quote-handover-columns">
          <div className="quote-handover-group">
            <h3><Check size={21} strokeWidth={2.5} /> ดำเนินการเรียบร้อยแล้ว</h3>
            <ul className="quote-handover-completed">
              {handoverItems.map((item) => (
                <li key={item.title}><span><Check size={17} strokeWidth={2.5} /></span><div><strong>{item.title}</strong><p>{item.detail}</p></div></li>
              ))}
            </ul>
          </div>

          <div className="quote-handover-group">
            <h3><Check size={21} strokeWidth={2.5} /> ระบบและข้อมูลที่ส่งมอบแล้ว</h3>
            <ul className="quote-handover-access-list">
              {handoverAccessItems.map(([name, status]) => (
                <li key={name}><span><Check size={15} strokeWidth={2.5} /></span><div><strong>{name}</strong><small>{status}</small></div></li>
              ))}
            </ul>
          </div>
        </div>

      </section>

      <section className="shell quote-section quote-capacity">
        <div className="quote-section-head">
          <div><p className="eyebrow">OPTIONAL CAPACITY EXPANSION</p><h2>ตัวเลือกขยายจำนวนผู้ชม</h2></div>
          <p>รายการต่อไปนี้เป็นทางเลือกเพิ่มเติม และยังไม่รวมอยู่ในยอดรวมหลัก</p>
        </div>
        <div className="quote-table-wrap">
          <table>
            <thead><tr><th>ผู้ชมพร้อมกันสูงสุด</th><th>ค่าเพิ่มต่อเดือน</th><th>ค่าบริการรวมต่อเดือน</th><th>ค่าเพิ่มประมาณการต่อวัน</th></tr></thead>
            <tbody>
              {tiers.map((item) => (
                <tr key={item.viewers}>
                  <td><strong>{fmt(item.viewers)} คน</strong>{item.viewers === 400 && <small>ระดับพื้นฐาน</small>}</td>
                  <td>{item.extra ? `+${fmt(item.extra)} บาท` : 'รวมแล้ว'}</td>
                  <td className="capacity-total-price">{fmt(item.total)} บาท</td>
                  <td>{item.extra ? `${fmt2(item.extra / WORK_DAYS)} บาท` : '–'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="shell quote-section quote-records">
        <div className="quote-section-head">
          <div><p className="eyebrow">WORK ITEMS</p><h2>รายการงานภายหลังส่งมอบ</h2></div>
          <p>แสดงสถานะ วันที่ สิ่งที่ต้องดำเนินการ และค่าใช้จ่ายของแต่ละรายการ</p>
        </div>
        <div className="quote-table-wrap">
          <table>
            <thead><tr><th>Task</th><th>สถานะ</th><th>วันที่ของสถานะ</th><th>Action ที่ต้องดำเนินการ</th><th>ค่าใช้จ่าย</th></tr></thead>
            <tbody>
              {postDeliveryRecords.map((record) => (
                <tr key={record.task}>
                  <td><strong>{record.task}</strong></td>
                  <td><span className="record-status">{record.status}</span></td>
                  <td>{record.date}</td>
                  <td>{record.action}</td>
                  <td className="record-cost">{record.cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="shell quote-section quote-maintenance">
        <div>
          <p className="eyebrow">SERVICE STATUS</p>
          <h2>หลักเกณฑ์การพิจารณาค่าใช้จ่าย</h2>
          <p className="support-origin">โครงการได้ส่งมอบแล้ว และระยะบำรุงรักษาระบบ (M/A) สิ้นสุดแล้ว จึงต้องพิจารณารายการที่แจ้งเข้ามาเป็นรายกรณี</p>
        </div>
        <div className="support-rules">
          <article>
            <ShieldCheck size={25} strokeWidth={1.4} />
            <div><span className="rule-status no-charge">ไม่คิดค่าใช้จ่าย</span><strong>ข้อบกพร่องจากงานพัฒนาเดิม</strong><p>หากตรวจสอบแล้วพบว่าเป็นข้อบกพร่องจากงานพัฒนาเดิม และยังอยู่ภายในระยะรับประกัน 1 ปีนับจากวันส่งมอบ{DELIVERY_DATE ? ` (${DELIVERY_DATE})` : ''} จะดำเนินการแก้ไขโดยไม่คิดค่าใช้จ่าย</p></div>
          </article>
          <article>
            <FileText size={25} strokeWidth={1.4} />
            <div><span className="rule-status chargeable">เสนอราคา</span><strong>งานเพิ่มเติมหรือนอกขอบเขตเดิม</strong><p>การเพิ่มฟังก์ชัน ปรับเปลี่ยนระบบ หรือรายการที่ไม่ได้เป็นข้อบกพร่องจากงานพัฒนาเดิม จะได้รับการประเมินและเสนอราคาก่อนดำเนินการ</p></div>
          </article>
          <article>
            <Server size={25} strokeWidth={1.4} />
            <div><span className="rule-status chargeable">มีค่าใช้จ่าย</span><strong>การ Deploy ระบบใหม่จากกรณี Server ขาดอายุ</strong><p>หาก Server หมดอายุ ถูกระงับ หรือระบบไม่สามารถใช้งานได้เนื่องจากการไม่ต่ออายุบริการ การติดตั้งและ Deploy ระบบใหม่ถือเป็นงานบริการเพิ่มเติมและมีค่าใช้จ่าย</p></div>
          </article>
        </div>
      </section>

      <section className="shell quote-section quote-terms">
        <div><p className="eyebrow">SERVICE CONDITIONS</p><h2>เงื่อนไขการให้บริการ</h2></div>
        <ul>
          <li>ระบบดังกล่าวเป็นระบบเดิมที่บริษัทได้พัฒนาและส่งมอบเรียบร้อยแล้ว</li>
          <li>การติดตั้งระบบใหม่เนื่องจาก Server เดิมหมดอายุหรือหยุดให้บริการ ไม่ถือเป็นข้อบกพร่องจากการพัฒนาระบบเดิม และไม่อยู่ภายใต้เงื่อนไขการรับประกันงานพัฒนา</li>
          <li>ค่าบริการ Re-deployment เป็นค่าดำเนินการนำระบบเดิมกลับมาติดตั้งบนโครงสร้างพื้นฐานใหม่</li>
          <li>การกู้คืนข้อมูลเดิมขึ้นอยู่กับความพร้อมของข้อมูลสำรอง และความสามารถในการเข้าถึง Server เดิม</li>
        </ul>
      </section>

      <footer className="quote-footer">
        <div className="shell quote-footer-inner">
          <Brand href="/#top" />
          <div><strong>บริษัท วัลดัส อินเตอร์แอคทีฟ จำกัด</strong><span>เลขทะเบียน 0105564086120</span></div>
          <div><a href="tel:+66614935625"><Phone size={15} />061-493-5625</a><a href="mailto:contact@valdus.co.th"><Mail size={15} />contact@valdus.co.th</a></div>
        </div>
      </footer>
    </main>
  )
}

export default function App() {
  if (window.location.pathname.startsWith('/handover')) return <HandoverPage />
  if (window.location.pathname.startsWith('/quotation')) return <QuotationPage />
  return <LandingPage />
}
