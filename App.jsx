import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { Lock, PhoneOff, Mic, Volume2 } from 'lucide-react'

const PASSWORD = '01052025'

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}
const fadeLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}
const fadeRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}
const scaleIn = {
  hidden: { opacity: 0, scale: 0.7 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] } },
}

function AnimatedSection({ children, variants = fadeUp, delay = 0, className = '', style = {} }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={variants}
      transition={{ delay }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  )
}

function StarField({ count = 60 }) {
  const stars = useRef(
    Array.from({ length: count }, (_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: Math.random() * 2.5 + 0.5,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 4,
    }))
  ).current
  return (
    <div className="star-field">
      {stars.map(s => (
        <div
          key={s.id}
          className="star"
          style={{
            top: `${s.top}%`, left: `${s.left}%`,
            width: s.size, height: s.size,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

function FairyLights() {
  const colors = ['#ff6b9d','#ffb347','#87ceeb','#ff6b9d','#ffe066','#b39ddb','#ff8a80','#80cbc4','#ff6b9d','#ffe066','#ff6b9d','#ffb347']
  return (
    <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 28, padding: '10px 16px' }}>
      {colors.map((c, i) => (
        <div
          key={i}
          className="fairy-light"
          style={{
            background: c,
            animationDuration: `${1.2 + (i % 4) * 0.4}s`,
            animationDelay: `${(i * 0.18) % 2}s`,
          }}
        />
      ))}
    </div>
  )
}

function ChatBubble({ who, text, time, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const isLeft = who === 'her'
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isLeft ? -40 : 40, scale: 0.9 }}
      animate={inView ? { opacity: 1, x: 0, scale: 1 } : {}}
      transition={{ delay, duration: 0.5, ease: [0.34, 1.2, 0.64, 1] }}
      style={{ display: 'flex', justifyContent: isLeft ? 'flex-start' : 'flex-end', marginBottom: 8 }}
    >
      <div style={{ maxWidth: 280 }}>
        {isLeft && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, marginLeft: 4 }}>
            <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg,#e91e8c,#ff6b9d)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>🌸</div>
            <span style={{ fontSize: '0.75rem', color: '#888', fontWeight: 600 }}>Arike</span>
          </div>
        )}
        <div className={isLeft ? 'chat-bubble-left' : 'chat-bubble-right'}>
          <p style={{ fontSize: '0.92rem', lineHeight: 1.5, color: isLeft ? '#333' : 'white' }}>{text}</p>
          {time && <p style={{ fontSize: '0.7rem', color: isLeft ? '#aaa' : 'rgba(255,255,255,0.7)', textAlign: 'right', marginTop: 4 }}>{time}</p>}
        </div>
      </div>
    </motion.div>
  )
}

function NicknameTag({ name, subtitle, color }) {
  return (
    <AnimatedSection variants={scaleIn}>
      <div style={{
        background: 'white', borderRadius: 16, padding: '16px 20px', textAlign: 'center',
        boxShadow: `0 6px 25px ${color}33`, border: `2px solid ${color}22`,
      }}>
        <p style={{ fontFamily: "'Dancing Script',cursive", fontSize: '1.5rem', color, fontWeight: 700 }}>{name}</p>
        <p style={{ fontSize: '0.75rem', color: '#888', marginTop: 4 }}>= {subtitle}</p>
      </div>
    </AnimatedSection>
  )
}

export default function App() {
  const [unlocked, setUnlocked] = useState(false)
  const [password, setPassword] = useState('')
  const [shake, setShake] = useState(false)
  const [error, setError] = useState('')
  const [hearts, setHearts] = useState([])

  const spawnHeart = useCallback((x, y) => {
    const emojis = ['❤️','💕','💗','💓','💖','🌸','✨','💝']
    const newHearts = Array.from({ length: 4 }, (_, i) => ({
      id: Date.now() + i + Math.random(),
      x: x - 20 + Math.random() * 40,
      y: y - 20,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
    }))
    setHearts(h => [...h, ...newHearts])
  }, [])

  const removeHeart = useCallback((id) => setHearts(h => h.filter(x => x.id !== id)), [])

  const handleClick = useCallback((e) => {
    if (unlocked) spawnHeart(e.clientX, e.clientY)
  }, [unlocked, spawnHeart])

  const handleUnlock = () => {
    const clean = password.replace(/[^0-9]/g, '')
    if (clean === PASSWORD || password === PASSWORD) {
      setUnlocked(true)
    } else {
      setShake(true)
      setError('Hmm... try our special date 🍀')
      setTimeout(() => { setShake(false); setError('') }, 1500)
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#1a0a2e', position: 'relative' }} onClick={handleClick}>

      {/* Floating hearts */}
      {hearts.map(h => (
        <div
          key={h.id}
          className="float-heart-particle"
          style={{ left: h.x, top: h.y }}
          onAnimationEnd={() => removeHeart(h.id)}
        >
          {h.emoji}
        </div>
      ))}

      {/* LOCK SCREEN */}
      <AnimatePresence>
        {!unlocked && (
          <motion.div
            key="lock"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.9 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 1000,
              background: 'linear-gradient(135deg, #1a0a2e 0%, #2d1b3d 50%, #3d0b2e 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <StarField count={90} />
            <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 420, padding: '0 28px', textAlign: 'center' }}>
              <motion.div
                animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                style={{ fontSize: '4.5rem', marginBottom: 20 }}
              >
                💑
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                style={{
                  fontFamily: "'Dancing Script',cursive",
                  fontSize: 'clamp(2.2rem,8vw,3.5rem)',
                  color: 'white',
                  marginBottom: 8,
                  textShadow: '0 0 30px rgba(233,30,140,0.5)',
                }}
              >
                Hey Shuttumani <span className="heartbeat">💕</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                style={{ color: 'rgba(255,255,255,0.7)', marginBottom: 6, fontSize: '0.95rem' }}
              >
                Ithu nammade kadha aanu...
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                style={{ color: 'rgba(255,255,255,0.55)', marginBottom: 36, fontSize: '0.9rem' }}
              >
                Ready aano? 💫
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
              >
                <div style={{ position: 'relative' }}>
                  <Lock size={16} style={{ position: 'absolute', left: 18, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.4)', pointerEvents: 'none' }} />
                  <input
                    className={`password-input ${shake ? 'shake' : ''}`}
                    style={{ paddingLeft: 44 }}
                    type="text"
                    placeholder="Password ente shuttumani"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleUnlock()}
                    onClick={e => e.stopPropagation()}
                  />
                </div>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ color: '#ff6b9d', fontSize: '0.85rem' }}
                  >
                    {error}
                  </motion.p>
                )}
                <button className="unlock-btn" onClick={(e) => { e.stopPropagation(); handleUnlock() }}>
                  Unlock Our Story 🔐
                </button>
                <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.78rem' }}>
                  Hint: Our special date 🍀 (DDMMYYYY)
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN STORY */}
      {unlocked && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>

          {/* ── HERO ── */}
          <section className="section-wrapper" style={{
            minHeight: '100vh',
            background: 'linear-gradient(180deg, #0d0822 0%, #1a0a2e 65%, #3d0b2e 100%)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            padding: '80px 24px', position: 'relative',
          }}>
            <StarField count={110} />
            <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: 700 }}>
              <motion.div
                initial={{ opacity: 0, scale: 0.4 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1, duration: 0.9, ease: [0.34, 1.56, 0.64, 1] }}
                style={{ fontSize: '5rem', marginBottom: 24 }}
              >
                💑
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                style={{
                  fontFamily: "'Dancing Script',cursive",
                  fontSize: 'clamp(2.8rem,8vw,5.5rem)',
                  color: 'white',
                  textShadow: '0 0 40px rgba(233,30,140,0.5)',
                  marginBottom: 16,
                  lineHeight: 1.2,
                }}
              >
                Hey Shuttumani <span className="heartbeat">💕</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', marginBottom: 36 }}
              >
                Ithu nammade kadha aanu... 🌸
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: 20, padding: '22px 36px',
                  maxWidth: 420, margin: '0 auto',
                }}
              >
                <p style={{ fontFamily: "'Dancing Script',cursive", color: 'rgba(255,255,255,0.9)', fontSize: '1.15rem', lineHeight: 1.8 }}>
                  Every love story is beautiful,<br />
                  but ours is my favourite <span className="heartbeat">💕</span>
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8 }}
                className="bounce"
                style={{ marginTop: 56, color: 'rgba(255,255,255,0.35)', fontSize: '1.5rem' }}
              >
                ↓
              </motion.div>
            </div>
          </section>

          {/* ── FIRST MESSAGE ── */}
          <section className="section-wrapper" style={{
            background: 'linear-gradient(180deg, #fff8f0 0%, #ffeef5 100%)',
            padding: '80px 24px',
          }}>
            <div style={{ maxWidth: 680, margin: '0 auto' }}>
              <AnimatedSection variants={fadeLeft}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                  <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'linear-gradient(135deg,#e91e8c,#ff6b9d)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, boxShadow: '0 4px 15px rgba(233,30,140,0.3)' }}>🌸</div>
                  <div>
                    <p style={{ fontWeight: 700, color: '#333', fontSize: '1.05rem' }}>Arike</p>
                    <p style={{ fontSize: '0.75rem', color: '#aaa' }}>May 1, 10:42 PM</p>
                  </div>
                </div>
              </AnimatedSection>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 28, alignItems: 'start' }}>
                <div>
                  <ChatBubble who="her" text="ithil ippo candid maathre ullo 🙂" time="10:42 PM" delay={0.1} />
                  <AnimatedSection variants={fadeUp} delay={0.35}>
                    <div style={{ marginTop: 20, padding: '0 6px' }}>
                      <p style={{ color: '#666', fontSize: '0.9rem', lineHeight: 1.95 }}>
                        This is my first message<br />
                        on Arike .<br />
                        Njan orikkalum expect cheythilla...<br />
                        ithu ivide vare etthumennu <span className="heartbeat" style={{ display: 'inline-block' }}>❤️</span>
                      </p>
                    </div>
                  </AnimatedSection>
                </div>
                <AnimatedSection variants={scaleIn} delay={0.4}>
                  <div className="polaroid" style={{ width: 130 }}>
                    <div style={{ width: '100%', aspectRatio: '3/4', background: 'linear-gradient(135deg,#fce4ec,#f8bbd0)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3.5rem' }}>🌸</div>
                    <p style={{ textAlign: 'center', marginTop: 10, fontFamily: "'Dancing Script',cursive", color: '#888', fontSize: '0.78rem' }}>Her photo that<br />made me say hi 💕</p>
                  </div>
                </AnimatedSection>
              </div>
            </div>
          </section>

          {/* ── REPLY ── */}
          <section className="section-wrapper" style={{
            background: 'linear-gradient(180deg, #fce4ec 0%, #f48fb1 100%)',
            padding: '80px 24px',
          }}>
            <div style={{ maxWidth: 680, margin: '0 auto' }}>
              <AnimatedSection variants={fadeRight}>
                <h2 style={{ fontFamily: "'Dancing Script',cursive", color: '#880e4f', fontSize: '2rem', textAlign: 'right', marginBottom: 8 }}>
                  Nee reply cheythu... 💕
                </h2>
                <p style={{ color: '#ad1457', fontSize: '0.9rem', textAlign: 'right', marginBottom: 28, lineHeight: 1.8 }}>
                  Simple reply aayirunnu...<br />
                  pakse it was the start of our beautiful journey
                </p>
              </AnimatedSection>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <ChatBubble who="her" text="Haha 😄😄" delay={0.1} />
                <ChatBubble who="her" text="Yes 😊" time="10:48 PM" delay={0.3} />
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.55, duration: 0.4, ease: [0.34,1.56,0.64,1] }}
                  style={{ display: 'flex', marginTop: 6 }}
                >
                  <div style={{ background: 'rgba(255,255,255,0.7)', borderRadius: 50, padding: '6px 14px', fontSize: '1.3rem', backdropFilter: 'blur(4px)' }}>
                    ❤️
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* ── NEXT DAY ── */}
          <section className="section-wrapper" style={{
            background: 'linear-gradient(180deg, #fff8f0 0%, #ffeef5 100%)',
            padding: '80px 24px',
          }}>
            <div style={{ maxWidth: 680, margin: '0 auto' }}>
              <AnimatedSection variants={fadeLeft}>
                <h2 style={{ fontFamily: "'Dancing Script',cursive", color: '#c2185b', fontSize: '2rem', marginBottom: 6 }}>
                  Next day... 🌅
                </h2>
                <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: 4 }}>aval thanne message ayachu! 😄💌</p>
                <p style={{ color: '#888', fontSize: '0.85rem', marginBottom: 4 }}>Ithaan njan first time feel cheythathu...</p>
                <p style={{ color: '#888', fontSize: '0.85rem', marginBottom: 32 }}>aval interested aanu enn <span className="heartbeat" style={{ display: 'inline-block' }}>❤️</span></p>
              </AnimatedSection>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 28, alignItems: 'start' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <ChatBubble who="her" text="Good morning ☀️" delay={0.1} />
                  <ChatBubble who="her" text="Namukk mindi nokiyaalo.. telegram undo" delay={0.28} />
                  <ChatBubble who="her" text="Free aano innu?" time="9:11 AM" delay={0.46} />
                </div>
                <AnimatedSection variants={scaleIn} delay={0.5}>
                  <div className="polaroid-r" style={{ width: 120 }}>
                    <div style={{ width: '100%', aspectRatio: '3/4', background: 'linear-gradient(135deg,#f8bbd0,#fce4ec)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>😊</div>
                  </div>
                </AnimatedSection>
              </div>
            </div>
          </section>

          {/* ── TELEGRAM CALL ── */}
          <section className="section-wrapper" style={{
            background: 'linear-gradient(180deg, #0d0822 0%, #1a0a3e 100%)',
            padding: '80px 24px', position: 'relative', minHeight: 500,
          }}>
            <StarField count={70} />
            <div style={{ maxWidth: 680, margin: '0 auto', position: 'relative', zIndex: 1 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
                <AnimatedSection variants={scaleIn}>
                  <div className="tg-call">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                      <div style={{ fontSize: '1.8rem' }}>✈️</div>
                      <div>
                        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.72rem' }}>Telegram Call</p>
                        <p style={{ color: 'white', fontWeight: 700 }}>Shuttumani 💕</p>
                        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>00:00:17</p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
                      <motion.div
                        animate={{ boxShadow: ['0 0 0px rgba(233,30,140,0)', '0 0 30px rgba(233,30,140,0.6)', '0 0 0px rgba(233,30,140,0)'] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg,#e91e8c,#ff6b9d)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem' }}
                      >🌸</motion.div>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: 16 }}>
                      <div style={{ width: 46, height: 46, borderRadius: '50%', background: 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Mic size={18} color="white" />
                      </div>
                      <motion.div
                        animate={{ boxShadow: ['0 0 0px rgba(229,57,53,0.4)', '0 0 20px rgba(229,57,53,0.8)', '0 0 0px rgba(229,57,53,0.4)'] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        style={{ width: 54, height: 54, borderRadius: '50%', background: '#e53935', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >
                        <PhoneOff size={20} color="white" />
                      </motion.div>
                      <div style={{ width: 46, height: 46, borderRadius: '50%', background: 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Volume2 size={18} color="white" />
                      </div>
                    </div>
                  </div>
                </AnimatedSection>

                <AnimatedSection variants={fadeRight} delay={0.2}>
                  <h2 style={{ fontFamily: "'Dancing Script',cursive", color: 'white', fontSize: '2rem', lineHeight: 1.5, marginBottom: 16 }}>
                    Pinne chats il ninn...<br />
                    Telegram call 📞
                  </h2>
                  <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.95, fontSize: '0.9rem' }}>
                    Nammol thammil<br />
                    details share cheythu...<br />
                    Nammal maathram ulle world start aayi <span className="heartbeat" style={{ display: 'inline-block' }}>💫</span>
                  </p>
                </AnimatedSection>
              </div>
            </div>
          </section>

          {/* ── CALLS BECAME HOURS ── */}
          <section className="section-wrapper" style={{
            background: 'linear-gradient(180deg, #1a0a3e 0%, #0d0822 100%)',
            padding: '16px 24px 80px', position: 'relative',
          }}>
            <StarField count={50} />
            <FairyLights />
            <div style={{ maxWidth: 680, margin: '28px auto 0', position: 'relative', zIndex: 1 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
                <AnimatedSection variants={fadeLeft}>
                  <h2 style={{ fontFamily: "'Dancing Script',cursive", color: 'white', fontSize: '2.2rem', lineHeight: 1.45, marginBottom: 20 }}>
                    Calls became hours...<br />
                    Hours became nights... 🌙
                  </h2>
                  <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.95, fontSize: '0.9rem' }}>
                    Orikalum call cut cheyyaan thonniyilla...<br />
                    Sleep on the same call...<br />
                    Unarunnathum callil thanne...<br />
                    I felt the warmth of you ✨
                  </p>
                </AnimatedSection>

                <AnimatedSection variants={scaleIn} delay={0.25}>
                  <div className="note-card float-bob">
                    <p style={{ fontFamily: "'Dancing Script',cursive", color: '#e91e8c', fontSize: '1.1rem', marginBottom: 6 }}>Nights with you 💕</p>
                    <p style={{ fontFamily: "'Dancing Script',cursive", color: '#333', fontSize: '2.8rem', fontWeight: 700 }}>8:32:17</p>
                    <p style={{ fontFamily: "'Dancing Script',cursive", color: '#888', fontSize: '0.95rem', marginTop: 6 }}>The longest call ever 😍</p>
                  </div>
                </AnimatedSection>
              </div>
            </div>
          </section>

          {/* ── NICKNAMES ── */}
          <section className="section-wrapper" style={{
            background: 'linear-gradient(180deg, #fff8f0 0%, #ffeef5 100%)',
            padding: '80px 24px',
          }}>
            <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>
              <AnimatedSection variants={fadeUp}>
                <h2 style={{ fontFamily: "'Dancing Script',cursive", color: '#c2185b', fontSize: '2rem', marginBottom: 8 }}>
                  Njan aadyam ayi ninne vilichu... Dundudu 😄
                </h2>
                <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: 10 }}>Athu pinne ente special aay 💕</p>
                <p style={{ fontFamily: "'Dancing Script',cursive", color: '#e91e8c', fontSize: '1.4rem', marginBottom: 6 }}>Pinne... Shuttumani 💝</p>
                <p style={{ color: '#888', fontSize: '0.85rem', lineHeight: 1.85, marginBottom: 44 }}>
                  Athu vare parayaan thanne<br />ente pondaattiide peru aay 💕
                </p>
              </AnimatedSection>

              <div style={{ display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap' }}>
                <NicknameTag name="Dundudu 😊" subtitle="My cute troublemaker" color="#ff6b9d" />
                <NicknameTag name="Shuttumani 💕" subtitle="My everything" color="#e91e8c" />
              </div>
            </div>
          </section>

          {/* ── BEFORE & NOW ── */}
          <section className="section-wrapper" style={{
            background: 'linear-gradient(180deg, #f3e5f5 0%, #fce4ec 100%)',
            padding: '80px 24px',
          }}>
            <div style={{ maxWidth: 680, margin: '0 auto' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center' }}>
                <AnimatedSection variants={fadeLeft}>
                  <h2 style={{ fontFamily: "'Dancing Script',cursive", color: '#7b1fa2', fontSize: '1.8rem', lineHeight: 1.55, marginBottom: 16 }}>
                    Nee eppozham parayum sigma aanennu...<br />
                    "premam onnu enikk areela "<br />
                    enn parayurannu... 😏
                  </h2>
                  <p style={{ color: '#888', fontSize: '0.88rem', marginBottom: 14 }}>ennittu aanu ippo nee...</p>
                  <p style={{ fontFamily: "'Dancing Script',cursive", color: '#e91e8c', fontSize: '1.4rem' }}>Romantic girl aayathu 💕</p>
                </AnimatedSection>

                <div style={{ display: 'flex', gap: 16, alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <AnimatedSection variants={scaleIn} delay={0.1}>
                    <div className="polaroid">
                      <div style={{ width: 100, aspectRatio: '3/4', background: 'linear-gradient(135deg,#ede7f6,#e8eaf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>😎</div>
                      <p style={{ textAlign: 'center', marginTop: 10, fontFamily: "'Dancing Script',cursive", color: '#888', fontSize: '0.78rem' }}>Before 😏</p>
                    </div>
                  </AnimatedSection>
                  <AnimatedSection variants={fadeUp} delay={0.25}>
                    <span style={{ fontSize: '1.4rem', color: '#888' }}>→</span>
                  </AnimatedSection>
                  <AnimatedSection variants={scaleIn} delay={0.4}>
                    <div className="polaroid-r">
                      <div style={{ width: 100, aspectRatio: '3/4', background: 'linear-gradient(135deg,#fce4ec,#f8bbd0)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>🥰</div>
                      <p style={{ textAlign: 'center', marginTop: 10, fontFamily: "'Dancing Script',cursive", color: '#888', fontSize: '0.78rem' }}>Now 🥰</p>
                    </div>
                  </AnimatedSection>
                </div>
              </div>
            </div>
          </section>

          {/* ── KOZHIKODE ── */}
          <section className="section-wrapper" style={{
            background: 'linear-gradient(180deg, #e8f5e9 0%, #fff8e1 100%)',
            padding: '80px 24px',
          }}>
            <div style={{ maxWidth: 680, margin: '0 auto' }}>
              <AnimatedSection variants={fadeUp}>
                <div style={{ textAlign: 'center', marginBottom: 44 }}>
                  <p style={{ color: '#888', fontSize: '0.9rem', marginBottom: 6 }}>Finally...</p>
                  <h2 style={{ fontFamily: "'Dancing Script',cursive", color: '#2e7d32', fontSize: '2.2rem', marginBottom: 12 }}>
                    we met in Kozhikode 🌿 <span className="heartbeat" style={{ display: 'inline-block' }}>💕</span>
                  </h2>
                  <p style={{ color: '#666', fontSize: '0.9rem', lineHeight: 1.9 }}>
                    Everything felt so real...<br />
                    like we already know each other forever
                  </p>
                </div>
              </AnimatedSection>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, alignItems: 'start' }}>
                <AnimatedSection variants={scaleIn} delay={0.1}>
                  <div className="polaroid">
                    <div style={{ width: '100%', aspectRatio: '1', background: 'linear-gradient(135deg,#a5d6a7,#c8e6c9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>🌊</div>
                    <p style={{ textAlign: 'center', marginTop: 10, fontFamily: "'Dancing Script',cursive", color: '#555', fontSize: '0.78rem' }}>Kozhikode 🌿</p>
                  </div>
                </AnimatedSection>
                <AnimatedSection variants={scaleIn} delay={0.25}>
                  <div className="polaroid-r">
                    <div style={{ width: '100%', aspectRatio: '1', background: 'linear-gradient(135deg,#fff8e1,#fff3c4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>🍛</div>
                    <p style={{ textAlign: 'center', marginTop: 10, fontFamily: "'Dancing Script',cursive", color: '#555', fontSize: '0.78rem' }}>Paragon Hotel<br />Chicken Biryani 🥚</p>
                  </div>
                </AnimatedSection>
                <AnimatedSection variants={fadeRight} delay={0.4}>
                  <div style={{ background: 'rgba(255,255,255,0.85)', borderRadius: 16, padding: 16, boxShadow: '0 4px 20px rgba(0,0,0,0.09)' }}>
                    <p style={{ fontFamily: "'Dancing Script',cursive", color: '#e91e8c', fontSize: '0.95rem', marginBottom: 8, lineHeight: 1.5 }}>Nee aa food<br />ente koode share cheythu...</p>
                    <p style={{ color: '#777', fontSize: '0.8rem', lineHeight: 1.8 }}>
                      Athu oru bhagyam allee...<br />
                      Athoru feeling aayirunnu.. pinne bill adikkan ulle gusthi <span className="heartbeat" style={{ display: 'inline-block' }}>❤️</span>
                    </p>
                  </div>
                </AnimatedSection>
              </div>
            </div>
          </section>

          {/* ── ANNIVERSARY ── */}
          <section className="section-wrapper" style={{
            background: 'linear-gradient(180deg, #1a0a2e 0%, #0d0822 100%)',
            padding: '80px 24px 60px', position: 'relative', minHeight: '85vh',
            display: 'flex', flexDirection: 'column', justifyContent: 'center',
          }}>
            <StarField count={130} />
            <div style={{ position: 'relative', zIndex: 1, maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>
              <AnimatedSection variants={fadeUp}>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1rem', marginBottom: 8 }}>from one message</p>
                <h2 style={{ fontFamily: "'Dancing Script',cursive", color: 'white', fontSize: 'clamp(2.2rem,6vw,4rem)', lineHeight: 1.4, textShadow: '0 0 30px rgba(233,30,140,0.4)' }}>
                  to a million memories...
                </h2>
                <p style={{ fontFamily: "'Dancing Script',cursive", color: 'rgba(255,255,255,0.75)', fontSize: '1.6rem', margin: '14px 0 48px' }}>
                  to forever with you 🌸
                </p>
              </AnimatedSection>

              <AnimatedSection variants={scaleIn} delay={0.3}>
                <motion.div
                  animate={{ boxShadow: ['0 0 25px rgba(233,30,140,0.35)', '0 0 55px rgba(233,30,140,0.7)', '0 0 25px rgba(233,30,140,0.35)'] }}
                  transition={{ repeat: Infinity, duration: 2.5 }}
                  style={{
                    background: 'linear-gradient(135deg,rgba(233,30,140,0.12),rgba(255,107,157,0.08))',
                    border: '2px solid rgba(233,30,140,0.35)',
                    borderRadius: 28, padding: '44px 32px',
                    margin: '0 auto', maxWidth: 380,
                  }}
                >
                  <div style={{ fontSize: '3.5rem', marginBottom: 14 }} className="heartbeat">💝</div>
                  <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.9rem', marginBottom: 6 }}>Happy</p>
                  <h1 className="shimmer-text" style={{ fontFamily: "'Dancing Script',cursive", fontSize: 'clamp(2.8rem,8vw,4.5rem)', fontWeight: 700 }}>
                    1st Anniversary
                  </h1>
                  <p style={{ fontFamily: "'Dancing Script',cursive", color: 'white', fontSize: '1.8rem', marginTop: 10 }}>
                    Shuttumani <span className="heartbeat" style={{ display: 'inline-block' }}>💕</span>
                  </p>
                </motion.div>
              </AnimatedSection>

              <AnimatedSection variants={fadeUp} delay={0.6}>
                <div style={{ marginTop: 44, background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 20, padding: '28px 24px', maxWidth: 500, margin: '40px auto 0' }}>
                  <p style={{ fontFamily: "'Dancing Script',cursive", color: 'rgba(255,255,255,0.82)', fontSize: '1.1rem', lineHeight: 2.1 }}>
                    Njan orikkalum better choice cheythettilla...<br />
                    I'd choose you in every lifetime<br />
                    and in every universe. 🌌<br />
                    I love you, Shuttumani 💕<br />
                  </p>
                  <p className="shimmer-text" style={{ fontFamily: "'Dancing Script',cursive", fontWeight: 700, fontSize: '1.2rem', marginTop: 8 }}>
                    Always. Forever. You. ✨
                  </p>
                </div>
              </AnimatedSection>

              <AnimatedSection variants={fadeUp} delay={0.9}>
                <div style={{ marginTop: 52, display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
                  {['💕','🌸','❤️','✨','💝','🌙','⭐','💗'].map((e, i) => (
                    <motion.span
                      key={i}
                      animate={{ y: [0, -10, 0], rotate: [0, 8, -8, 0] }}
                      transition={{ repeat: Infinity, duration: 2 + i * 0.25, delay: i * 0.18 }}
                      style={{ fontSize: '2rem', cursor: 'pointer', display: 'inline-block' }}
                      onClick={(ev) => { ev.stopPropagation(); spawnHeart(ev.clientX, ev.clientY) }}
                    >
                      {e}
                    </motion.span>
                  ))}
                </div>
                <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.72rem', marginTop: 36 }}>
                  Made with lots of love 💕
                </p>
              </AnimatedSection>
            </div>
          </section>

        </motion.div>
      )}
    </div>
  )
}
