import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const photos = [
  '/images/mahliyo-01.png',
  '/images/mahliyo-02.jpg',
  '/images/mahliyo-03.jpg',
  '/images/mahliyo-04.jpg',
  '/images/mahliyo-05.jpg',
  '/images/mahliyo-06.jpg',
  '/images/mahliyo-07.jpg',
  '/images/mahliyo-08.jpg',
  '/images/mahliyo-09.jpg'
];

function App() {
  const [stage, setStage] = useState('welcome');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [hint, setHint] = useState(false);
  const [activePhoto, setActivePhoto] = useState(null);
  const [surprise, setSurprise] = useState(false);
  const [roseBloom, setRoseBloom] = useState(false);
  const [answer, setAnswer] = useState('');
  const [extraPageOpen, setExtraPageOpen] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [audioCtx, setAudioCtx] = useState(null);
  const toggleMusic = () => {
    if (musicOn) { if (audioCtx) audioCtx.close(); setAudioCtx(null); setMusicOn(false); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    const ctx = new AC();
    [261.63, 329.63, 392, 329.63, 293.66, 349.23].forEach((freq, i) => {
      const osc = ctx.createOscillator(), gain = ctx.createGain(); osc.type = 'sine'; osc.frequency.value = freq;
      gain.gain.setValueAtTime(.0001, ctx.currentTime + i * .72); gain.gain.exponentialRampToValueAtTime(.03, ctx.currentTime + i * .72 + .08);
      gain.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime + i * .72 + .62); osc.connect(gain); gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * .72); osc.stop(ctx.currentTime + i * .72 + .65);
    }); setAudioCtx(ctx); setMusicOn(true);
  };
  const [showPassword, setShowPassword] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setActivePhoto(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    let last = 0;
    const onMove = (event) => {
      const now = Date.now();
      if (now - last < 95 || event.pointerType === 'touch') return;
      last = now;
      const dot = document.createElement('span');
      dot.className = 'cursor-rose-dust';
      dot.textContent = Math.random() > .55 ? '✧' : '·';
      dot.style.left = `${event.clientX}px`; dot.style.top = `${event.clientY}px`;
      document.body.appendChild(dot);
      window.setTimeout(() => dot.remove(), 850);
    };
    window.addEventListener('pointermove', onMove);
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useEffect(() => {
    const onPointerDown = (event) => {
      const target = event.target.closest('a, button');
      if (!target) return;
      target.classList.remove('tap-glow');
      void target.offsetWidth;
      target.classList.add('tap-glow');
      window.setTimeout(() => target.classList.remove('tap-glow'), 650);
      const sparkle = document.createElement('span');
      sparkle.className = 'click-sparkle';
      sparkle.textContent = ['✦', '♡', '✧'][Math.floor(Math.random() * 3)];
      const rect = target.getBoundingClientRect();
      sparkle.style.left = `${event.clientX - rect.left}px`;
      sparkle.style.top = `${event.clientY - rect.top}px`;
      target.appendChild(sparkle);
      window.setTimeout(() => sparkle.remove(), 850);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, []);

  const enter = (e) => {
    e?.preventDefault();
    if (password.trim().toLocaleLowerCase() === 'qaysar') {
      setError('');
      setStage('opening');
      window.setTimeout(() => setStage('site'), 1250);
    } else {
      setError('Not quite. Try once more — you can do it. ♡');
    }
  };

  return (
    <main>
      <div className="ambient-petals" aria-hidden="true">{['✿', '❀', '✧', '❁', '♡', '✿', '❀'].map((petal, i) => <span key={i} className={`ambient-petal petal-${i + 1}`}>{petal}</span>)}</div>
      {stage !== 'site' && (
        <section className={`gate ${stage === 'opening' ? 'gate-opening' : ''}`}>
          <div className="gate-glow" />
          <div className="gate-content">
            <div className="eyebrow"><span /> A PRIVATE LITTLE WORLD <span /></div>
            <div className="seal-wrap" aria-hidden="true">
              <div className="envelope">
                <div className="envelope-flap" />
                <div className="envelope-letter">M</div>
                <div className="wax">M</div>
              </div>
            </div>
            <p className="overline">A little something, just for you</p>
            <h1>Welcome,<br /><em>Mahliyo.</em></h1>
            <p className="gate-copy">Some things are better opened with a little curiosity.</p>
            {stage === 'opening' ? (
              <div className="opening-note">A little surprise is unfolding…</div>
            ) : (
              <form className="pass-form" onSubmit={enter}>
                <label htmlFor="secret">THE SECRET WORD</label>
                <div className="input-wrap">
                  <input id="secret" type={showPassword ? 'text' : 'password'} value={password} onChange={e => { setPassword(e.target.value); setError(''); }}
                    placeholder="Sirli so‘zni kiriting" autoComplete="off" autoCapitalize="none" />
                  <button className="reveal-pass" type="button" onClick={() => setShowPassword(v => !v)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? '◉' : '◎'}</button>
                  <button type="submit" aria-label="Open the letter">↗</button>
                </div>
                <button className="hint-btn" type="button" onClick={() => setHint(v => !v)}>
                  {hint ? 'Hide hint' : 'Need a hint?'} <span>✧</span>
                </button>
                {hint && <p className="hint-text">Bir oz qaysar, lekin o‘ziga xos… Javob 6 harfdan iborat. ♡</p>}
                {error && <p className="error-text" role="status">{error}</p>}
              </form>
            )}
            <div className="gate-foot">MADE WITH CARE <span>✦</span> FOR MAHLIYO</div>
          </div>
        </section>
      )}

      {stage === 'site' && (
        <>
          <nav className="nav">
            <a className="brand" href="#top" onClick={() => setMobileMenu(false)}>M<span>.</span></a>
            <button className="menu-toggle" onClick={() => setMobileMenu(v => !v)} aria-expanded={mobileMenu} aria-label="Toggle navigation">{mobileMenu ? '×' : '☰'}</button>
            <div className={`nav-links ${mobileMenu ? 'nav-open' : ''}`}>
              <a href="#story" onClick={() => setMobileMenu(false)}>A NOTE</a><a href="#gallery" onClick={() => setMobileMenu(false)}>GALLERY</a><a href="#surprise" onClick={() => setMobileMenu(false)}>SURPRISE</a>
            </div>
            <a className="music-toggle" href="#training-song">♫ TRAINING SEASON</a>
          </nav>

          <section className="hero" id="top">
            <div className="hero-grain" />
            <div className="hero-copy">
              <span className="hero-number">A LITTLE DIGITAL GIFT <b>✦</b> 2026</span>
              <p className="eyebrow"><span /> A LITTLE WORLD, JUST FOR YOU <span /></p>
              <p className="hero-kicker">FOR MAHLIYO · WITH ALL MY HEART</p>
              <h1>Mahliyo,<br />you make this<br /><em>world brighter.</em></h1>
              <p className="hero-sub">So I made this little corner of the internet, just to remind you how special you are.</p>
              <a className="discover" href="#story">DISCOVER THIS LITTLE WORLD <span>↓</span></a>
            </div>
            <div className="hero-photo-frame">
              <div className="photo-outline" />
              <img src={photos[0]} alt="Mahliyo" />
              <div className="photo-caption">A MOMENT, JUST AS IT IS <span>✦</span></div>
            </div>
            <div className="hero-side">A SMALL DIGITAL GIFT · EST. WITH CARE</div>
          </section>

          <section className="note-section" id="story">
            <div className="section-index">01 / A NOTE</div>
            <div className="note-inner">
              <p className="eyebrow">A FEW WORDS FOR YOU</p>
              <h2>Some people are<br />a beautiful part<br /><em>of our story.</em></h2>
              <p className="note-body">Bu sahifa sen uchun tayyorlangan kichik bir sovg‘a. Har bir rasmi, har bir so‘zi va har bir mayda detali yaxshi niyat bilan tanlangan. Umid qilamanki, uni ko‘rganingda o‘zingni qadrli his qilasan.</p>
              <div className="signature">Samimiyat bilan, <span>♡</span></div>
            </div>
            <div className="note-ornament">M</div>
          </section>

          <section className="gallery-section" id="gallery">
            <div className="section-head">
              <div><p className="eyebrow">02 / THE GALLERY</p><h2>Little <em>moments.</em></h2></div>
              <p className="gallery-intro">Nine little memories,<br />kept just as they are.</p>
            </div>
            <div className="gallery-grid">
              {photos.map((src, i) => (
                <button className={`gallery-item item-${i % 5}`} key={src} onClick={() => setActivePhoto(src)} aria-label={`Open photo ${i + 1}`}>
                  <img src={src} alt={`Mahliyo — photo ${i + 1}`} loading={i > 2 ? 'lazy' : 'eager'} />
                  <span className="photo-number">0{i + 1} <b>↗</b></span>
                </button>
              ))}
            </div>
            <p className="gallery-foot">ORIGINAL PHOTOS · NO FILTERS · NO RETOUCHING</p>
          </section>

          <section className="surprise-section" id="surprise">
            <p className="eyebrow">03 / A SMALL SURPRISE</p>
            <div className={`bloom-rose ${roseBloom ? 'bloomed' : ''}`}>✿</div>
            <h2>A little<br /><em>love note.</em></h2><p>Take your time. There are a few more little surprises waiting for you.</p>
            <button className="surprise-button" onClick={() => setRoseBloom(v => !v)}>{roseBloom ? 'LET THE ROSE REST' : 'BLOOM A ROSE'} <span>✿</span></button>
            <div className="question-card"><p className="eyebrow">A LITTLE QUESTION</p><h3>Would you like to discover one more page?</h3>
              <div className="answer-actions"><button onClick={() => { setAnswer('yes'); setExtraPageOpen(true); window.setTimeout(() => document.getElementById('one-more-page')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 120); }}>Yes, why not ✦</button><button onClick={() => { setAnswer('maybe'); setExtraPageOpen(false); }}>Maybe later</button></div>
              {answer === 'maybe' && <p className="answer-reply">No rush. This little page will be right here. ♡</p>}
            </div>
            {extraPageOpen && <section className="extra-page" id="one-more-page" aria-live="polite"><p className="eyebrow">A LITTLE PAGE, JUST FOR YOU</p><div className="extra-page-flower">✿</div><h3>And here is<br /><em>one more little thing.</em></h3><p>Some people make ordinary days feel a little more special. This page is a small reminder that you are appreciated, exactly as you are.</p><div className="extra-page-signature">A little thought, kept just for you. ♡</div><button className="extra-page-close" onClick={() => setExtraPageOpen(false)}>CLOSE THIS PAGE</button></section>}
            <div className="music-card" id="training-song">
              <div className="music-card-art"><span>♫</span><i>♪</i><b>TS</b></div>
              <div className="music-card-copy">
                <p className="eyebrow">A SONG FOR THIS LITTLE MOMENT</p>
                <h3>Training Season</h3>
                <p>Dua Lipa · 2024 · 3:29</p>
              </div>
              <div className="spotify-frame">
                <iframe
                  width="100%"
                  height="166"
                  src="https://www.youtube.com/embed/EWnx-5Unfkc"
                  title="Shohruhbek Ergashev - Go'zal yorim"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <p className="music-note">Press play to listen. Spotify may ask you to sign in.</p>
            </div>
            <button className="surprise-button letter-trigger" onClick={() => setSurprise(v => !v)}>{surprise ? 'CLOSE THE LETTER' : 'OPEN YOUR LETTER'} <span>♡</span></button>
            {surprise && <div className="letter-stage">
              <div className="letter-sparkle sparkle-one">✧</div><div className="letter-sparkle sparkle-two">♡</div>
              <div className="letter-envelope"><div className="letter-envelope-back"></div><div className="letter-envelope-paper"><div className="letter-rule">A NOTE FOR MAHLIYO</div><p>I don't know what the future holds, but I'm glad I met you.</p><span>With care, ♡</span></div><div className="letter-envelope-flap"></div><div className="letter-envelope-front"></div><div className="letter-seal">M</div></div>
            </div>}
          </section>
          <section className="final-section"><p className="eyebrow">MADE WITH CARE</p><h2>Some moments<br />are simple, but<br /><em>unforgettable.</em></h2><p>Thank you for taking a little time to explore this page.</p><a href="#top" className="discover">BACK TO THE BEGINNING <span>↑</span></a></section>

          <footer><a className="brand" href="#top">M<span>.</span></a><p>MADE WITH CARE, FOR MAHLIYO <span aria-hidden="true">♡</span></p><a href="#top" className="back-top">BACK TO TOP ↑</a></footer>
        </>
      )}

      {activePhoto && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setActivePhoto(null)}>
          <button className="close-lightbox" onClick={() => setActivePhoto(null)} aria-label="Close">×</button>
          <img src={activePhoto} alt="Mahliyo — original photo" onClick={e => e.stopPropagation()} />
          <p>ORIGINAL PHOTO · UNEDITED</p>
        </div>
      )}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
