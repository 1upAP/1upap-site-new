import { useState, useEffect, useRef } from "react";

// ── Exact brand colors from logo PDF ──
const PURPLE = "#1A0A2E";
const PURPLE_MID = "#241440";
const PURPLE_LIGHT = "#2E1A52";
const PURPLE_GLOW = "#6B3FA0";
const GOLD = "#FFB300";
const GOLD_LIGHT = "#FFCA40";
const GOLD_DIM = "#CC8F00";
const DARK = "#0D0618";
const TEXT_LIGHT = "#C8BFD6";
const TEXT_DIM = "#7A6F8E";
const WHITE = "#FFFFFF";
const EMAIL = "Contact@1upap.com";

/* ── SVG Logo matching the PDF exactly: pentagon shield with arrow, 1UP, line, ATHLETIC, PERFORMANCE ── */
const Logo = ({ size = 60 }) => {
  const s = size / 120;
  return (
    <svg width={120 * s} height={120 * s} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 4 L116 4 L116 85 L60 116 L4 85 Z" fill="none" stroke={GOLD} strokeWidth="3.5"/>
      <path d="M10 10 L110 10 L110 82 L60 110 L10 82 Z" fill={PURPLE}/>
      <path d="M14 14 L106 14 L106 80 L60 107 L14 80 Z" fill="none" stroke={GOLD} strokeWidth="0.8" opacity="0.35"/>
      <g transform="translate(60, 28)">
        <line x1="0" y1="8" x2="0" y2="-8" stroke={GOLD} strokeWidth="3" strokeLinecap="round"/>
        <polyline points="-6,0 0,-10 6,0" fill="none" stroke={GOLD} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
      <text x="60" y="60" textAnchor="middle" fontFamily="'Bebas Neue', Arial Black, sans-serif" fontWeight="700" fontSize="38" fill={WHITE} letterSpacing="3">1UP</text>
      <line x1="30" y1="68" x2="90" y2="68" stroke={GOLD} strokeWidth="2"/>
      <text x="60" y="83" textAnchor="middle" fontFamily="'Bebas Neue', Arial Black, sans-serif" fontWeight="700" fontSize="16" fill={GOLD} letterSpacing="4">ATHLETIC</text>
      <text x="60" y="97" textAnchor="middle" fontFamily="'Bebas Neue', Arial Black, sans-serif" fontWeight="700" fontSize="12" fill={WHITE} letterSpacing="3">PERFORMANCE</text>
    </svg>
  );
};

const LogoSmall = () => (
  <svg width="32" height="34" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 4 L116 4 L116 85 L60 116 L4 85 Z" fill="none" stroke={GOLD} strokeWidth="4"/>
    <path d="M10 10 L110 10 L110 82 L60 110 L10 82 Z" fill={PURPLE}/>
    <g transform="translate(60, 28)">
      <line x1="0" y1="8" x2="0" y2="-8" stroke={GOLD} strokeWidth="3.5" strokeLinecap="round"/>
      <polyline points="-6,0 0,-10 6,0" fill="none" stroke={GOLD} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
    <text x="60" y="62" textAnchor="middle" fontFamily="'Bebas Neue', Arial Black, sans-serif" fontWeight="700" fontSize="42" fill={WHITE} letterSpacing="3">1UP</text>
    <line x1="28" y1="70" x2="92" y2="70" stroke={GOLD} strokeWidth="2.5"/>
    <text x="60" y="86" textAnchor="middle" fontFamily="'Bebas Neue', Arial Black, sans-serif" fontWeight="700" fontSize="15" fill={GOLD} letterSpacing="3">ATHLETIC</text>
    <text x="60" y="100" textAnchor="middle" fontFamily="'Bebas Neue', Arial Black, sans-serif" fontWeight="700" fontSize="11" fill={WHITE} letterSpacing="2.5">PERFORMANCE</text>
  </svg>
);

export default function App() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", age: "", sport: "", message: "" });
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");
  const [scrollY, setScrollY] = useState(0);
  const [vis, setVis] = useState(new Set());
  const refs = useRef({});

  useEffect(() => {
    const h = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setVis((p) => new Set([...p, e.target.dataset.s])); }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    Object.values(refs.current).forEach((r) => r && obs.observe(r));
    return () => obs.disconnect();
  }, []);

  const reg = (n) => (el) => { if (el) { el.dataset.s = n; refs.current[n] = el; } };
  const show = (n) => vis.has(n);
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) { setErr("Please enter your name."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setErr("Please enter a valid email address."); return; }
    if (!form.phone.trim()) { setErr("Please enter a phone number."); return; }
    setErr("");
    const subj = encodeURIComponent("Free Trial Request \u2013 " + form.name);
    const body = encodeURIComponent(
      "New Free Trial Session Request\n\nParent/Guardian: " + form.name +
      "\nEmail: " + form.email + "\nPhone: " + form.phone +
      "\nAthlete's Age: " + (form.age || "\u2014") +
      "\nPrimary Sport: " + (form.sport || "\u2014") +
      "\nMessage: " + (form.message || "\u2014") +
      "\n\nSubmitted from 1upap.com"
    );
    window.open("mailto:" + EMAIL + "?subject=" + subj + "&body=" + body, "_self");
    setSent(true);
  };

  const u = (k, v) => setForm({ ...form, [k]: v });

  return (
    <div style={{ background: DARK, color: "#fff", fontFamily: "'Outfit', sans-serif", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Bebas+Neue&display=swap');
        *{margin:0;padding:0;box-sizing:border-box}html{scroll-behavior:smooth}body{background:${DARK}}
        .nav{position:fixed;top:0;left:0;right:0;z-index:100;padding:1rem 2rem;display:flex;justify-content:space-between;align-items:center;transition:all .4s}
        .nav.stuck{background:${DARK}f2;backdrop-filter:blur(20px);padding:.55rem 2rem;border-bottom:1px solid ${PURPLE_GLOW}15}
        .nav-left{display:flex;align-items:center;gap:12px;cursor:pointer}
        .nav-mid{display:flex;gap:1.8rem;align-items:center}
        .nl{color:${TEXT_DIM};font-size:.62rem;letter-spacing:2px;text-transform:uppercase;background:none;border:none;cursor:pointer;font-family:'Outfit',sans-serif;font-weight:500;transition:color .3s}.nl:hover{color:${GOLD}}
        .nav-cta{padding:7px 20px;border:1px solid ${GOLD};color:${GOLD};font-size:.62rem;letter-spacing:3px;text-transform:uppercase;background:0 0;cursor:pointer;transition:all .3s;font-family:'Outfit',sans-serif;font-weight:500}.nav-cta:hover{background:${GOLD};color:${DARK}}
        .hero{min-height:100vh;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;position:relative;overflow:hidden;padding:2rem}
        .hero-bg{position:absolute;inset:0;background:radial-gradient(ellipse 60% 45% at 50% 38%,${PURPLE_GLOW}0d 0%,transparent 70%),radial-gradient(ellipse 40% 35% at 75% 65%,${GOLD}04 0%,transparent 55%),linear-gradient(180deg,${DARK} 0%,${PURPLE} 45%,${DARK} 100%)}
        .hero-grid{position:absolute;inset:0;background-image:linear-gradient(${PURPLE_GLOW}05 1px,transparent 1px),linear-gradient(90deg,${PURPLE_GLOW}05 1px,transparent 1px);background-size:50px 50px}
        .hero-in{position:relative;z-index:1;max-width:860px}
        .hero-badge{display:inline-block;padding:5px 16px;border:1px solid ${GOLD}44;color:${GOLD};font-size:.65rem;letter-spacing:4px;text-transform:uppercase;margin-top:1.2rem;font-weight:500;animation:fd 1s ease-out}
        .hero-h{font-family:'Bebas Neue',sans-serif;font-size:clamp(2.8rem,8.5vw,7rem);line-height:.95;letter-spacing:2px;margin:1rem 0;animation:fu 1s ease-out .2s both}
        .g{color:${GOLD}}.hero-p{font-size:clamp(.88rem,2vw,1.05rem);color:${TEXT_LIGHT};max-width:540px;margin:0 auto 2rem;line-height:1.8;font-weight:300;animation:fu 1s ease-out .4s both}
        .cta{display:inline-block;padding:15px 40px;background:linear-gradient(135deg,${GOLD},${GOLD_LIGHT});color:${DARK};font-family:'Bebas Neue',sans-serif;font-size:1.1rem;letter-spacing:3px;border:none;cursor:pointer;transition:all .3s;animation:fu 1s ease-out .6s both;text-decoration:none}.cta:hover{transform:translateY(-2px);box-shadow:0 8px 32px ${GOLD}2a}
        .scroll-h{position:absolute;bottom:1.5rem;left:50%;transform:translateX(-50%);animation:pulse 2s ease-in-out infinite;z-index:1}
        .scroll-l{width:1px;height:32px;background:linear-gradient(to bottom,${GOLD}80,transparent);margin:0 auto}
        .sec{padding:5rem 2rem;position:relative}
        .si{max-width:1060px;margin:0 auto;opacity:0;transform:translateY(32px);transition:all .85s cubic-bezier(.16,1,.3,1)}.si.v{opacity:1;transform:translateY(0)}
        .sl{color:${GOLD};font-size:.65rem;letter-spacing:4px;text-transform:uppercase;margin-bottom:.7rem;font-weight:500}
        .sh{font-family:'Bebas Neue',sans-serif;font-size:clamp(1.9rem,4.2vw,3.3rem);letter-spacing:2px;margin-bottom:1rem;line-height:1}
        .st{color:${TEXT_LIGHT};font-size:.95rem;line-height:1.8;max-width:640px;font-weight:300}
        .dv{width:42px;height:2px;background:linear-gradient(90deg,${GOLD},${PURPLE_GLOW});margin:1.5rem 0}
        .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:1px;background:${GOLD}12;border:1px solid ${GOLD}12}
        .sc{background:${PURPLE};padding:2rem .8rem;text-align:center;transition:background .4s}.sc:hover{background:${PURPLE_MID}}
        .sn{font-family:'Bebas Neue',sans-serif;font-size:2.8rem;color:${GOLD};line-height:1;margin-bottom:.3rem}
        .slb{font-size:.62rem;letter-spacing:3px;font-weight:600;margin-bottom:.2rem}
        .ss{font-size:.62rem;color:${TEXT_DIM};font-weight:300}
        .pg{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:1.1rem;margin-top:2rem}
        .pc{background:linear-gradient(155deg,${PURPLE_MID},${PURPLE});border:1px solid ${PURPLE_GLOW}10;padding:2rem 1.5rem;transition:all .4s;position:relative;overflow:hidden}
        .pc::after{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,${GOLD},transparent);opacity:0;transition:opacity .4s}.pc:hover::after{opacity:1}.pc:hover{border-color:${PURPLE_GLOW}28;transform:translateY(-3px)}
        .pi{font-size:1.5rem;margin-bottom:.7rem}
        .pt{font-family:'Bebas Neue',sans-serif;font-size:1.1rem;letter-spacing:2px;margin-bottom:.4rem}
        .pd{color:${TEXT_DIM};font-size:.8rem;line-height:1.7;font-weight:300}
        .ota-sec{background:linear-gradient(135deg,${PURPLE} 0%,${PURPLE_MID} 50%,${PURPLE} 100%);border-top:1px solid ${GOLD}0c;border-bottom:1px solid ${GOLD}0c}
        .ota-b{display:inline-flex;align-items:center;gap:8px;padding:6px 16px;border:1px solid ${GOLD}44;background:${GOLD}08;margin-bottom:1rem}
        .ota-bt{font-family:'Bebas Neue',sans-serif;font-size:.9rem;letter-spacing:3px;color:${GOLD}}
        .qb{max-width:600px;margin:1.8rem auto 0;padding:1.5rem;border-left:2px solid ${GOLD}25;border-right:2px solid ${GOLD}25;text-align:center}
        .qt{font-size:.95rem;color:${TEXT_LIGHT};line-height:1.8;font-style:italic;font-weight:300}
        .qa{margin-top:.6rem;color:${GOLD};font-size:.65rem;letter-spacing:2px;text-transform:uppercase}
        .gg{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1.5rem;margin-top:1.5rem}
        .gi{border-left:2px solid ${GOLD}25;padding-left:1.2rem}
        .gt{font-family:'Bebas Neue',sans-serif;font-size:1.1rem;letter-spacing:2px;margin-bottom:.4rem}
        .gd{color:${TEXT_DIM};font-size:.82rem;line-height:1.7;font-weight:300}
        .fsec{background:linear-gradient(180deg,${DARK} 0%,${PURPLE} 50%,${DARK} 100%)}
        .fb{max-width:500px;margin:0 auto;background:${PURPLE_MID};border:1px solid ${GOLD}12;padding:2rem;position:relative}
        .fb::before{content:'';position:absolute;top:-1px;left:18%;right:18%;height:2px;background:linear-gradient(90deg,transparent,${GOLD},transparent)}
        .fg{margin-bottom:.9rem}
        .fl{display:block;font-size:.58rem;letter-spacing:3px;text-transform:uppercase;color:${GOLD};margin-bottom:.3rem;font-weight:500}
        .fi{width:100%;padding:11px 12px;background:${DARK};border:1px solid ${PURPLE_GLOW}1a;color:#fff;font-family:'Outfit',sans-serif;font-size:.85rem;font-weight:300;transition:border-color .3s;outline:none}.fi:focus{border-color:${GOLD}45}.fi::placeholder{color:${TEXT_DIM}}
        .fr{display:grid;grid-template-columns:1fr 1fr;gap:.7rem}
        .sbtn{width:100%;padding:14px;background:linear-gradient(135deg,${GOLD},${GOLD_LIGHT});color:${DARK};font-family:'Bebas Neue',sans-serif;font-size:1.05rem;letter-spacing:3px;border:none;cursor:pointer;transition:all .3s;margin-top:.3rem}.sbtn:hover{box-shadow:0 6px 24px ${GOLD}25;transform:translateY(-1px)}
        .fe{color:#ff6b6b;font-size:.75rem;margin-bottom:.6rem;padding:6px 10px;background:#ff6b6b10;border:1px solid #ff6b6b18}
        .ok{text-align:center;padding:1.8rem}
        .okc{width:50px;height:50px;border:2px solid ${GOLD};border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto .8rem;font-size:1.2rem;color:${GOLD}}
        .foot{padding:2.2rem 2rem;text-align:center;border-top:1px solid ${PURPLE_GLOW}0c}
        .fbn{font-family:'Bebas Neue',sans-serif;font-size:1.1rem;letter-spacing:4px;margin:.5rem 0 .3rem}
        .flks{display:flex;justify-content:center;gap:1.2rem;margin:.5rem 0;flex-wrap:wrap}
        .flk{color:${TEXT_DIM};font-size:.6rem;letter-spacing:2px;text-transform:uppercase;text-decoration:none;transition:color .3s;cursor:pointer;background:none;border:none;font-family:'Outfit',sans-serif}.flk:hover{color:${GOLD}}
        .fem{color:${GOLD};font-size:.75rem;text-decoration:none;letter-spacing:1px;display:inline-block;margin:.2rem 0}.fem:hover{color:${GOLD_LIGHT}}
        .fcp{color:${TEXT_DIM};font-size:.6rem;font-weight:300;margin-top:.4rem}
        @keyframes fu{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fd{from{opacity:0;transform:translateY(-18px)}to{opacity:1;transform:translateY(0)}}
        @keyframes pulse{0%,100%{opacity:.5}50%{opacity:1}}
        @media(max-width:768px){.nav-mid{display:none}.fr{grid-template-columns:1fr}.fb{padding:1.4rem}.sec{padding:3.2rem 1.2rem}.pg{grid-template-columns:1fr 1fr}.gg{grid-template-columns:1fr}}
        @media(max-width:480px){.pg{grid-template-columns:1fr}.stats{grid-template-columns:1fr 1fr}}
      `}</style>

      <nav className={`nav ${scrollY > 60 ? "stuck" : ""}`}>
        <div className="nav-left" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><LogoSmall /></div>
        <div className="nav-mid">
          <button className="nl" onClick={() => go("about")}>About</button>
          <button className="nl" onClick={() => go("training")}>Training</button>
          <button className="nl" onClick={() => go("ota")}>Certification</button>
          <button className="nl" onClick={() => go("signup")}>Contact</button>
        </div>
        <button className="nav-cta" onClick={() => go("signup")}>Free Trial</button>
      </nav>

      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-grid" style={{ transform: `translateY(${scrollY * 0.1}px)` }} />
        <div className="hero-in">
          <Logo size={88} />
          <div className="hero-badge">OTA CERTIFIED &bull; AGES 7&ndash;18 &bull; GROUP TRAINING</div>
          <h1 className="hero-h">DON'T JUST<br />PLAY THE GAME.<br /><span className="g">DOMINATE IT.</span></h1>
          <p className="hero-p">Elite group training for young athletes. We build speed, power, and the unshakable mindset that separates good from great.</p>
          <button className="cta" onClick={() => go("signup")}>CLAIM YOUR FREE TRIAL SESSION</button>
        </div>
        <div className="scroll-h"><div className="scroll-l" /></div>
      </section>

      <section className="sec" style={{ padding: "0 2rem" }}>
        <div ref={reg("stats")} className={`si ${show("stats") ? "v" : ""}`}>
          <div className="stats">
            {[{n:"84",l:"PRO ATHLETES",s:"Trained with OTA system"},{n:"51",l:"DRAFT PICKS",s:"Including 11 first-rounders"},{n:"500+",l:"COLLEGE COMMITS",s:"And counting"},{n:"7\u201318",l:"AGES SERVED",s:"Every young athlete"}].map((x,i)=>(
              <div key={i} className="sc"><div className="sn">{x.n}</div><div className="slb">{x.l}</div><div className="ss">{x.s}</div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="about">
        <div ref={reg("about")} className={`si ${show("about") ? "v" : ""}`}>
          <div className="sl">WHO WE ARE</div>
          <h2 className="sh">WE DON'T JUST BUILD<br />FASTER ATHLETES.<br /><span className="g">WE BUILD STRONGER MINDS.</span></h2>
          <div className="dv" />
          <p className="st">1UP Athletic Performance is a youth athletic development program for ages 7 to 18. We train the engine that powers every sport — speed, agility, explosiveness, and age-appropriate strength — alongside the mental toughness that separates athletes who compete from athletes who dominate.</p>
          <br /><p className="st">Our group training sessions are held at parks, fields, and outdoor spaces in your community. No gym contracts. No long drives. Just real training, real competition, and real results — brought directly to you.</p>
        </div>
      </section>

      <section className="sec" id="training" style={{ background: PURPLE }}>
        <div ref={reg("pillars")} className={`si ${show("pillars") ? "v" : ""}`}>
          <div className="sl">THE 1UP SYSTEM</div>
          <h2 className="sh">FOUR PILLARS OF <span className="g">PERFORMANCE</span></h2>
          <div className="pg">
            {[{i:"\u26A1",t:"SPEED & AGILITY",d:"Linear speed, change of direction, and first-step explosiveness that translates directly to game day."},{i:"\uD83D\uDCAA",t:"STRENGTH & POWER",d:"Age-appropriate strength and conditioning building durable, explosive athletes \u2014 not just bigger ones."},{i:"\uD83E\uDDE0",t:"MENTAL PERFORMANCE",d:"Confidence, resilience, focus under pressure, and competitive discipline built into every session."},{i:"\uD83D\uDCCA",t:"MEASURABLE RESULTS",d:"Every athlete is baseline tested, tracked, and reassessed. Parents see real numbers improve."}].map((p,j)=>(
              <div key={j} className="pc"><div className="pi">{p.i}</div><div className="pt">{p.t}</div><div className="pd">{p.d}</div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec ota-sec" id="ota">
        <div ref={reg("ota")} className={`si ${show("ota") ? "v" : ""}`}>
          <div className="ota-b"><span style={{fontSize:"1rem"}}>🏆</span><span className="ota-bt">OTA CERTIFIED</span></div>
          <h2 className="sh">TRAINED BY THE<br /><span className="g">STANDARD IN ATHLETIC PERFORMANCE</span></h2>
          <div className="dv" />
          <p className="st">1UP is certified through Overtime Athletes — one of the most respected names in performance training. OTA's proven system has produced results at every level, from youth development to the professional stage. Their methodology is recognized for continuing education by NASM, NSCA, ISSA, and AFAA.</p>
          <br /><p className="st">When your athlete trains with 1UP, they're getting the same methodology used to develop elite competitors — not generic personal training drills.</p>
          <div className="qb">
            <div className="qt">"Every rep I coach is backed by real experience and relentless execution. OTA grew from a grind to a global standard. Not by chasing hype — but by chasing results."</div>
            <div className="qa">Chris Barnard — Founder, Overtime Athletes</div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div ref={reg("group")} className={`si ${show("group") ? "v" : ""}`}>
          <div className="sl">THE 1UP DIFFERENCE</div>
          <h2 className="sh">WHY GROUP TRAINING<br /><span className="g">BUILDS BETTER ATHLETES</span></h2>
          <div className="dv" />
          <div className="gg">
            {[{t:"COMPETITIVE FIRE",d:"When athletes line up and the whistle blows, there's no hiding. That pressure simulates game day and builds athletes who thrive under it."},{t:"PEER ACCOUNTABILITY",d:"In a group, athletes hold each other to a standard. If you're not locked in, the group notices. That builds character no solo session can."},{t:"AFFORDABLE ACCESS",d:"Group training makes elite-level development accessible for families. Professional methodology at a fraction of private coaching costs."}].map((x,i)=>(
              <div key={i} className="gi"><div className="gt">{x.t}</div><div className="gd">{x.d}</div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec fsec" id="signup">
        <div ref={reg("form")} className={`si ${show("form") ? "v" : ""}`} style={{ textAlign: "center" }}>
          <div className="sl">GET STARTED</div>
          <h2 className="sh">CLAIM YOUR <span className="g">FREE TRIAL SESSION</span></h2>
          <p style={{color:TEXT_DIM,fontSize:".85rem",marginBottom:"1.8rem",fontWeight:300}}>See what real athletic development looks like. No commitment. No pressure. Just results.</p>
          <div className="fb">
            {!sent ? (
              <form onSubmit={submit} noValidate>
                {err && <div className="fe">{err}</div>}
                <div className="fg"><label className="fl">Parent / Guardian Name *</label><input className="fi" type="text" placeholder="Your full name" value={form.name} onChange={e=>u("name",e.target.value)} /></div>
                <div className="fr">
                  <div className="fg"><label className="fl">Email *</label><input className="fi" type="email" placeholder="you@email.com" value={form.email} onChange={e=>u("email",e.target.value)} /></div>
                  <div className="fg"><label className="fl">Phone *</label><input className="fi" type="tel" placeholder="(555) 555-5555" value={form.phone} onChange={e=>u("phone",e.target.value)} /></div>
                </div>
                <div className="fr">
                  <div className="fg"><label className="fl">Athlete's Age</label><input className="fi" type="text" placeholder="e.g. 12" value={form.age} onChange={e=>u("age",e.target.value)} /></div>
                  <div className="fg"><label className="fl">Primary Sport</label><input className="fi" type="text" placeholder="e.g. Basketball" value={form.sport} onChange={e=>u("sport",e.target.value)} /></div>
                </div>
                <div className="fg"><label className="fl">Message (optional)</label><input className="fi" type="text" placeholder="Anything else we should know?" value={form.message} onChange={e=>u("message",e.target.value)} /></div>
                <button type="submit" className="sbtn">RESERVE MY FREE SESSION &rarr;</button>
                <p style={{color:TEXT_DIM,fontSize:".6rem",marginTop:".5rem",fontWeight:300}}>All inquiries sent directly to {EMAIL}</p>
              </form>
            ) : (
              <div className="ok">
                <div className="okc">&#10003;</div>
                <h3 style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"1.5rem",letterSpacing:2,marginBottom:".6rem"}}>YOU'RE <span className="g">IN.</span></h3>
                <p style={{color:TEXT_LIGHT,lineHeight:1.7,fontWeight:300,fontSize:".88rem"}}>Your email app should open with your trial request pre-filled. Hit send and we'll reach out within 24 hours.</p>
                <p style={{color:TEXT_DIM,fontSize:".75rem",marginTop:".6rem"}}>Or email us directly at <a href={"mailto:"+EMAIL} style={{color:GOLD,textDecoration:"none"}}>{EMAIL}</a></p>
              </div>
            )}
          </div>
        </div>
      </section>

      <footer className="foot">
        <LogoSmall />
        <div className="fbn"><span className="g">1UP</span> ATHLETIC PERFORMANCE</div>
        <div className="flks">
          <button className="flk" onClick={()=>go("about")}>About</button>
          <button className="flk" onClick={()=>go("training")}>Training</button>
          <button className="flk" onClick={()=>go("ota")}>Certification</button>
          <button className="flk" onClick={()=>go("signup")}>Free Trial</button>
          <a className="flk" href="https://overtimeathletes.com" target="_blank" rel="noopener noreferrer">OTA</a>
        </div>
        <a href={"mailto:"+EMAIL} className="fem">{EMAIL}</a>
        <p className="fcp">&copy; 2026 1UP Athletic Performance. All rights reserved. | 1upap.com</p>
        <p className="fcp">Youth Athletic Development | Ages 7&ndash;18 | OTA Certified</p>
      </footer>
    </div>
  );
}
