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
const FIRST_MONTH_SUBTOTAL = REDEPLOY_PRICE + BASE_PRICE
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

  return (
    <main className="quotation-page" id="top">
      <Ambient />
      <header className="quote-header">
        <div className="shell quote-nav">
          <Brand href="/#top" />
          <div className="quote-actions">
            <a href="/#top">กลับหน้าหลัก</a>
          </div>
        </div>
      </header>

      <section className="shell quote-hero">
        <div>
          <p className="eyebrow">QUOTATION</p>
          <h1>ใบเสนอราคา Re-deployment<br />ระบบ Live Streaming</h1>
          <p className="quote-intro">จัดหา Server รายใหม่ จัดเตรียมโครงสร้างพื้นฐาน และนำระบบเดิมกลับมาติดตั้งเพื่อเปิดให้บริการอีกครั้ง</p>
        </div>
        <div className="quote-status">
          <FileText size={22} strokeWidth={1.4} />
          <span>ขอบเขตใบเสนอราคา</span>
          <strong>Re-deployment + Server Infrastructure</strong>
        </div>
      </section>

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

      <section className="shell quote-summary" aria-labelledby="quote-summary-title">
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

      <section className="shell quote-grand-total" aria-labelledby="quote-total-title">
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

      <section className="shell quote-approval" aria-label="การยืนยันใบเสนอราคา">
        <div><span>ผู้เสนอราคา</span><i /><small>บริษัท วัลดัส อินเตอร์แอคทีฟ จำกัด</small></div>
        <div><span>ผู้อนุมัติ / ลูกค้า</span><i /><small>ลงนามและวันที่</small></div>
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
  return window.location.pathname.startsWith('/quotation') ? <QuotationPage /> : <LandingPage />
}
