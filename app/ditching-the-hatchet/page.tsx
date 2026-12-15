"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Star,
  Flame,
  Clock,
  ShieldCheck,
  Battery,
  Truck,
  Snowflake,
  Smartphone,
  Wrench,
  Thermometer,
  Gift,
  Hand,
  ArrowRight,
} from "lucide-react"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { trackCtaClick } from "@/lib/tracking"

const CDN = "https://cdn.shopify.com/s/files/1/0651/8299/0379/files"
const img = (file: string, width = 800) => `${CDN}/${file}?width=${width}`
const LOGO = `${CDN}/Copy_of_COMFORT_CRADLE_Logos_5.png?v=1765838330&width=240`

type IconName = "Flame" | "Clock" | "ShieldCheck" | "Battery" | "Truck" | "Snowflake" | "Smartphone" | "Wrench" | "Thermometer" | "Gift" | "Hand" | "ArrowRight"

type Reason = {
  badge: string
  title: string
  image: string
  alt: string
  /** real UGC loop in public/gift-clips/<clip>.mp4 (+ .webp poster); replaces the still */
  clip?: string
  body: string
  highlight: string
  /** verbatim review from the PDP, never paraphrased */
  quote?: { text: string; who: string }
  cta?: string
}

// ============================================================
// /ditching-the-hatchet : THE WOODSHED KINDLING SPLITTER, solution-aware listicle. PREVIEW, built 2026-12-15.
// listicle-1 shape (cloned from /gable-holiday-gift). Owner H1: people who heat with wood are ditching the
// hatchet for "these steel rings". Safety leads, ease is the second angle.
//
// Order = the questions he asks before he swaps:
//   1 what does it fix?  the hand comes off the wood      2 isn't that the same swing?  nothing sharp is swung
//   3 is it slower?  no, the box fills faster             4 how does it fit my place?  screws to a stump
//   5 can I hand the job off?  yes                        6 what if I'm wrong?  30 days, warranty, $81 off
//
// OFFER read live 2026-12-15 off the PDP: variant 68430973108267, $149 / $230, save $81. No price printed here.
// Unit (Kindling Splitter/brain/CANON.md): high carbon steel, 6.7 in ring, 12.2 in tall. Never "cast iron", "XL",
// "one piece", or a hammer / screws in the box. No rating row: no owner figure exists.
// Reviews verbatim, all 5 star Verified Purchase, each used once.
// Clips: public/gift-clips/dth-*.mp4. ring-holds-it = calidolife 2.2-5.8; full-box = wesleyallendiy 1.0-3.1,
// 13.2-17.6, 18.3-19.9; screw-to-stump = our own unit, rendered (the real drill clips show a rival's name).
// ============================================================

const C = {
  tag: "dth",
  pdpUrl: "https://fieldandharvestco.com/products/the-woodshed-kindling-splitter?variant=68430973108267&lp=dth",
  banner: { text: "$81 Off + Free 1 Year Warranty" },
  hero: {
    src: img("woodshed-g2-hatchet-vs.png", 1000),
    alt: "Same split, no hatchet. Left: one hand on the wood under a hatchet. Right: both hands on a hammer while the steel ring holds the wood",
  },
  saleBadge: "Save $81 + Free 1 Year Warranty",
  h1: { a: "6 Reasons People Who Heat With Wood Are", hi1: "Ditching The Hatchet", b: "And Making Kindling With", hi2: "This Steel Ring", c: "Instead" },
  intro:
    "Most of us learned kindling the same way: one hand holds the stick, the other brings the hatchet down beside it. Plenty of folks do it that way for forty years because nobody ever showed them another one. Here's the other one, and six reasons they don't go back.",
  heroCta: "See The Woodshed, $81 Off",
  trustLine: "Free 1 year warranty · 30 days to decide · Free US shipping",
  heroQuote: {
    text: "Absolute game changer when it comes to splitting kindling. I\u2019ve heated my house with wood for over 40 years- how did I not know about this?!",
    who: "Karen Vail, Verified Purchase",
  },
  reasons: [
    {
      badge: "YOUR FINGERS",
      title: "It holds the stick, so your hand comes off the wood",
      image: "",
      clip: "dth-ring-holds-it",
      alt: "A split stands by itself in the steel ring in front of a lit wood stove, then one hammer blow drops it in two halves",
      body: "Kindling is too thin to stand up by itself. That's why your other hand ends up on it, inches from the edge. Set that same stick in the ring and it stays standing. You let go, pick up the hammer and hit the top.",
      highlight: "Nobody has to hold it anymore.",
      quote: {
        text: "As an old fart it gets more difficult to split wood and this is like having someone hold it and if you miss your swing you wonk kill that friend!!!",
        who: "Jeffrey S. Richards, Verified Purchase",
      },
    },
    {
      badge: "THE SWING",
      title: "You still get to swing, just not at anything with an edge on it",
      image: img("woodshed-sec-05-head-macro.png"),
      alt: "Close up of the fixed splitting head with a split piece opened on either side of it",
      body: "The blade is fixed in the frame, down under the ring, and it never moves. Your hammer drives the wood onto it and the stick opens up. Any 2 to 5 lb hammer, small sledge or rubber mallet in the garage will do it.",
      highlight: "Same good whack. The sharp part sits still.",
      quote: {
        text: "This thing is amazing. I will never got back to splitting logs for kindling with an axe. Safe, convenient, and quick",
        who: "GROWF, Verified Purchase",
      },
    },
    {
      badge: "THE KINDLING BOX",
      title: "It fills the box in a few minutes",
      image: "",
      clip: "dth-full-box",
      alt: "A split drops into the ring, a hammer opens it, more sticks follow, and a crate sits full of fresh kindling",
      body: "With a hatchet you stand the stick up, it tips over, and you stand it up again. Here you drop one in, hit it, and drop in the next. Run the halves back through and they come out thinner every pass.",
      highlight: "A few minutes before supper and you're set for tomorrow's fire.",
      quote: {
        text: "Stop using a hatchet. Buy this. It cut my best hatchet pieces in half to thirds in half the time with half the work and safely. Great buy \u{1F44C}",
        who: "Gearhead7654, Verified Purchase",
      },
    },
    {
      badge: "YOUR BACK",
      title: "It screws down to a stump at whatever height suits you",
      image: "",
      clip: "dth-screw-to-stump",
      alt: "A drill drives a screw through the base of the splitter and into a stump beside the woodpile",
      body: "There are holes in the base. Run a few wood screws through them into a stump and it's planted. Pick a tall stump and you make the whole batch standing up, instead of bent over a chopping block.",
      highlight: "Set it up once and it's there every time you walk out to the pile.",
      quote: {
        text: "Works great for kindling! Mounted it on a log at the right height so I don't have to bend over. Well worth the money.",
        who: "Rich, Verified Purchase",
      },
    },
    {
      badge: "THE WHOLE HOUSE",
      title: "It turns kindling into a job anybody can do",
      image: img("woodshed-sec-07-kids-help.png"),
      alt: "A boy swings a rubber mallet onto a split standing in the ring while his dad watches",
      body: "The hatchet was always one person's job. This one you can hand off. It doesn't take a strong arm or a practiced aim, so whoever's home can fill the box, and the kids can knock out a pile with a small mallet while you watch.",
      highlight: "The fire isn't waiting on you to get home.",
      quote: {
        text: "Makes splitting wood so simple! If you can swing a mallet even without a lot of strength, you can make kindling.",
        who: "Lisa L, Verified Purchase",
      },
    },
    {
      badge: "30 DAYS TO DECIDE",
      title: "You get a month to try it next to your hatchet",
      image: img("woodshed-sec-12-guarantee.png"),
      alt: "The Woodshed Kindling Splitter with the 30 Days To Decide seal and the Free 1 Year Warranty plaque",
      body: "Make a box of kindling your old way, then make one on the ring. You've got 30 days to decide, with a full refund either way, and a free 1 year warranty on top. The Black Friday Sale takes $81 off right now, and US shipping is free.",
      highlight: "See which one you reach for the next morning.",
    },
  ] as Reason[],
  product: {
    badge: "Free 1 Year Warranty + 30 Days To Decide",
    headline: "The Woodshed Kindling Splitter",
    desc: "High carbon steel with a fixed blade and no moving parts. The ring is 6.7 inches across inside, made for the stove splits you already burn. Stand one in, hit the top, and you've got kindling.",
    offerBanner: "Black Friday: $81 Off",
    thumbs: [
      { src: img("woodshed-01-hero-woodshed-badges.png"), alt: "The Woodshed on a stump in a woodshed with a split standing in the ring" },
      { src: img("woodshed-03-spec-card.png"), alt: "Spec card: ring size, height, fixed splitting head, high carbon steel, screw holes" },
      { src: img("woodshed-g6-band-hammer.png"), alt: "Any hammer you own: hammer, small sledge or rubber mallet" },
      { src: img("woodshed-sec-10-woman-porch.png"), alt: "A woman making kindling on a snowy porch with a rubber mallet" },
      { src: img("woodshed-sec-04-woodstove-hearth.png"), alt: "The splitter on the hearth beside a lit wood stove and a basket of kindling" },
    ],
    benefits: [
      { icon: "Hand", text: "Hands off the wood" },
      { icon: "Wrench", text: "Works with the hammer you own" },
      { icon: "ShieldCheck", text: "Free 1 year warranty" },
      { icon: "Truck", text: "Free US shipping" },
    ] as { icon: IconName; text: string }[],
  },
  reviews: {
    headline: "They Put The Hatchet Away Too",
    sub: "From people who make their own kindling.",
    stars: true,
    items: [
      { title: "Love this kindling splitter", body: "10 out of 10 love this splitter. Easy to quickly split kindling without concern for injury. I've successfully used a hatchet forever, but this is easier and safer.", who: "Verified Purchase" },
      { title: "", body: "I gave this to my husband for Christmas last year. He didn't think much about it. We never opened it until I brought it up north with us this week. Just installed a wood stove so I opened the box and took it out to our wood pile. He had been trying a wedge but decided to try this. His reaction after one swing was, \"WOW!!!\" He loves it and says it was well worth the money I spent on it!! Heavy duty. Great quality. Sharp.", who: "CAB, Verified Purchase" },
      { title: "Buy this for your growing sons!", body: "I wanted to figure out a safe way to let my son help me chop wood. Found this splitter and turned him loose to start smashing small pieces of wood and making us kindling. He would do this for hours if we had enough wood to chop! It\u2019s been such a great outlet and honestly super helpful to me. :)", who: "Sean G., Verified Purchase" },
      { title: "", body: "Should have had one of these 30 yrs. ago, wonderful tool!", who: "Mary, Verified Purchase" },
    ],
  },
  faqSub: "What people ask before they hang up the hatchet.",
  faq: [
    {
      q: "Isn't that just trading a hatchet swing for a hammer swing?",
      a: "You're still swinging, and that's the fun of it. What changes is the rest. The hammer has no edge, the blade stays still inside the frame, and your other hand isn't holding the wood.",
    },
    {
      q: "I've used a hatchet for years and I'm fine. Why switch?",
      a: "Because it's quicker and you stop having to think about your fingers. The stick stands by itself, so there's no balancing it, no propping it up and no holding your breath on the thin ones.",
    },
    {
      q: "What wood does it split?",
      a: "The dry, seasoned splits you already burn, as long as they fit inside the 6.7 inch ring. Start with a stove split, then run the halves back through until they're as thin as you like.",
    },
    {
      q: "What do I hit it with?",
      a: "Any 2 to 5 lb hammer, a small sledge or a rubber mallet. The one hanging in your garage is fine.",
    },
    {
      q: "Do I have to screw it down?",
      a: "You can set it on concrete, a patio or a stump and start splitting. Screwing it to a stump keeps it planted and puts it at the height you like.",
    },
    {
      q: "What if I go back to my hatchet?",
      a: "You've got 30 days to decide and you get a full refund either way. If you keep it, the free 1 year warranty covers it for the year.",
    },
  ],
  sticky: {
    cta: "Get $81 Off The Woodshed",
    line: "Free 1 Year Warranty · 30 Days To Decide · Free US Shipping",
  },
}

// ============================================================
// PAGE BODY: listicle-1 shape (banner, logo, hero + CTA, 6 reason cards, product card,
// reviews, FAQ, always-on sticky CTA). Everything above this line is copy and config;
// nothing below it is product-specific. Self-contained on purpose: no shared lib beyond
// shadcn ui and lib/tracking.
// ============================================================

const ICONS = { Flame, Clock, ShieldCheck, Battery, Truck, Snowflake, Smartphone, Wrench, Thermometer, Gift, Hand, ArrowRight }

// Muted real-footage loop (the /holiday-gift-grange pattern): webp poster in the HTML, the mp4 only
// gets a src once it nears the viewport, plays while visible, pauses off screen. VideoPlay fires once
// per clip to Pixel + Clarity. Reduced motion: poster only.
const played = new Set<string>()
function LoopClip({ id, alt }: { id: string; alt: string }) {
  const ref = useRef<HTMLVideoElement | null>(null)
  const [armed, setArmed] = useState(false)
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    const el = ref.current
    if (!el || typeof IntersectionObserver === "undefined") {
      setArmed(true)
      return
    }
    const o = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setArmed(true)
          el.play?.()
            .then(() => {
              if (played.has(id)) return
              played.add(id)
              try {
                const w = window as unknown as { fbq?: (...a: unknown[]) => void; clarity?: (...a: unknown[]) => void }
                w.fbq?.("trackCustom", "VideoPlay", { page: C.tag, clip: id })
                w.clarity?.("set", "video_play", `${C.tag}-${id}`)
              } catch {
                // Never let analytics break playback.
              }
            })
            .catch(() => {})
        } else {
          el.pause?.()
        }
      },
      { threshold: 0, rootMargin: "200px 0px" },
    )
    o.observe(el)
    return () => o.disconnect()
  }, [id])
  return (
    <video
      ref={ref}
      src={armed ? `/gift-clips/${id}.mp4` : undefined}
      poster={`/gift-clips/${id}.webp`}
      muted
      loop
      playsInline
      autoPlay={armed}
      preload="none"
      aria-label={alt}
      className="block w-full aspect-square object-cover"
    />
  )
}

// Optional hero loop (C.hero.clip): 3:2 real UGC, above the fold, so it loads straight away
// (poster = first frame, then autoplay muted). Reduced motion: poster only. Pages without it keep the still.
const HERO_CLIP = (C.hero as { clip?: string }).clip
function HeroClip({ id, alt }: { id: string; alt: string }) {
  const ref = useRef<HTMLVideoElement | null>(null)
  const [still, setStill] = useState(false)
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setStill(true)
      return
    }
    ref.current?.play?.().catch(() => {})
  }, [])
  if (still) return <img src={`/gift-clips/${id}.webp`} alt={alt} className="w-full h-full object-cover" />
  return (
    <video
      ref={ref}
      src={`/gift-clips/${id}.mp4`}
      poster={`/gift-clips/${id}.webp`}
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
      aria-label={alt}
      className="block w-full h-full object-cover"
    />
  )
}

// The PDP promo bar, copied from /holiday-gift-grange, which is identical to the live PDP bar
// (fhb-promo on every sale PDP): BLACK FRIDAY SALE | <offer> + clock to local midnight.
// Text = the PDP's own line for this product (C.banner.text), upper-cased as the PDP prints it.
function PromoBar() {
  const [t, setT] = useState({ h: "00", m: "00", s: "00" })
  useEffect(() => {
    const pad = (n: number) => (n < 10 ? "0" : "") + n
    const tick = () => {
      const now = new Date()
      const end = new Date(now)
      end.setHours(24, 0, 0, 0)
      const sec = Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000))
      setT({ h: pad(Math.floor(sec / 3600)), m: pad(Math.floor((sec % 3600) / 60)), s: pad(sec % 60) })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="ebf-promo" role="region" aria-label="Sale">
      <div className="ebf-promo-in">
        <span className="ebf-promo-txt">
          <b>BLACK FRIDAY SALE</b>
          <i>|</i>
          <span className="ebf-promo-sub">
            {C.banner.text.toUpperCase()}
          </span>
        </span>
        <span className="ebf-promo-clock" data-ebf-clock>
          <span className="ebf-u">
            <b>00</b>
            <small>DAYS</small>
          </span>
          <em>:</em>
          <span className="ebf-u">
            <b>{t.h}</b>
            <small>HRS</small>
          </span>
          <em>:</em>
          <span className="ebf-u">
            <b>{t.m}</b>
            <small>MIN</small>
          </span>
          <em>:</em>
          <span className="ebf-u">
            <b>{t.s}</b>
            <small>SEC</small>
          </span>
        </span>
      </div>
      <style>{`
  .ebf-promo { background: linear-gradient(90deg, #000 0%, #17120a 50%, #4a3208 100%); color: #FBF6EC; border-bottom: 1px solid rgba(242,181,58,.35); }
  .ebf-promo-in { max-width: 1200px; margin: 0 auto; padding: 8px 16px; display: flex; align-items: center; justify-content: space-between; gap: 16px; }
  .ebf-promo-txt { font: 600 13px/1.3 ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif; letter-spacing: .04em; text-align: left; min-width: 0; }
  .ebf-promo-txt b { font-weight: 800; letter-spacing: .06em; color: #F2B53A; }
  .ebf-promo-txt i { font-style: normal; opacity: .6; margin: 0 10px; }
  .ebf-promo-clock { flex: none; display: inline-flex; align-items: flex-start; gap: 4px; }
  .ebf-promo-clock em { font-style: normal; font-weight: 700; line-height: 26px; opacity: .8; }
  .ebf-u { display: inline-flex; flex-direction: column; align-items: center; }
  .ebf-u b { background: rgba(242,181,58,.14); border: 1px solid rgba(242,181,58,.45); border-radius: 4px; min-width: 32px; padding: 3px 4px; text-align: center; font: 700 15px/1.2 ui-sans-serif, system-ui, -apple-system, Arial, sans-serif; font-variant-numeric: tabular-nums; color: #FBF6EC; }
  .ebf-u small { font-size: 8px; letter-spacing: .1em; opacity: .75; margin-top: 2px; }
  @media (max-width: 749px) { .ebf-promo-in { gap: 8px; padding: 8px 10px; } .ebf-promo-txt { flex: 1 1 auto; text-align: center; font-size: 10px; letter-spacing: 0; white-space: nowrap; } .ebf-promo-txt b { display: block; font-size: 12px; margin-bottom: 2px; } .ebf-promo-txt i { display: none; } .ebf-promo-sub { display: block; } .ebf-promo-clock { gap: 3px; } .ebf-u b { min-width: 23px; font-size: 11px; padding: 3px 2px; } .ebf-promo-clock em { line-height: 22px; } .ebf-u small { font-size: 7px; } }
      `}</style>
    </div>
  )
}

function Stars({ size = "w-4 h-4" }: { size?: string }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className={`${size} fill-[#FDB913] text-[#FDB913]`} />
      ))}
    </div>
  )
}

export default function DitchingTheHatchetPage() {
  const [mainImg, setMainImg] = useState(0)

  const cta = (location: string, label: string) => ({
    href: C.pdpUrl,
    onClick: () => trackCtaClick(`${C.tag}-${location}`, label),
  })

  return (
    <div className="min-h-screen bg-background">
      {/* PROMO BAR: the PDP's own sale bar */}
      <PromoBar />

      {/* HEADER */}
      <header className="py-3 px-4 flex items-center justify-center bg-card">
        <img src={LOGO} alt="Field & Harvest Co." className="h-7 md:h-10 w-auto object-contain" />
      </header>

      {/* HERO */}
      <section className="max-w-lg mx-auto px-4 py-8">
        {HERO_CLIP ? (
          <div className="relative w-full aspect-[3/2] rounded-2xl overflow-hidden shadow-lg bg-muted">
            <HeroClip id={HERO_CLIP} alt={C.hero.alt} />
          </div>
        ) : (
          <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-lg bg-muted">
            <img src={C.hero.src} alt={C.hero.alt} className="w-full h-full object-cover" fetchPriority="high" />
          </div>
        )}

        <div className="mt-5 text-center">
          <span className="inline-block bg-[#DDA15E]/20 rounded-md py-2 px-4 font-bold text-sm text-foreground">{C.saleBadge}</span>
        </div>

        <div className="mt-5 text-center">
          <h1 className="text-[32px] md:text-[42px] font-bold text-foreground leading-tight text-balance tracking-tight">
            {C.h1.a} <span className="text-[#C86F4C]">{C.h1.hi1}</span> {C.h1.b}{" "}
            <span className="text-[#C86F4C]">{C.h1.hi2}</span> {C.h1.c}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mt-4 leading-relaxed text-pretty max-w-md mx-auto">
            {C.intro}
          </p>
        </div>

        <a {...cta("hero", C.heroCta)}>
          <Button
            size="lg"
            className="w-full mt-8 bg-[#C86F4C] hover:bg-[#C86F4C]/90 text-white font-bold py-7 text-lg rounded-lg shadow-lg transition-all hover:shadow-xl"
          >
            {C.heroCta}
          </Button>
        </a>

        <p className="mt-4 text-center text-sm text-foreground font-medium text-balance">{C.trustLine}</p>

        <blockquote className="mt-6 border-l-4 border-[#DDA15E] bg-[#F4EFE3] rounded-r-lg px-4 py-3">
          <p className="text-sm italic text-foreground/85 leading-relaxed">&ldquo;{C.heroQuote.text}&rdquo;</p>
          <p className="mt-1.5 text-xs font-bold text-foreground">{C.heroQuote.who}</p>
        </blockquote>
      </section>

      {/* REASONS */}
      <section className="max-w-lg mx-auto px-4 py-12 space-y-10">
        {C.reasons.map((r, i) => (
          <div key={r.badge} className="bg-card rounded-2xl p-8 border border-border shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <Badge variant="secondary" className="text-xs uppercase tracking-wider font-bold bg-transparent">
                {r.badge}
              </Badge>
              <span className="text-xs font-bold text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance leading-tight">{r.title}</h3>

            {/* Every image renders whole at its own shape (square on these pages). Never crop. */}
            <div className="relative w-full rounded-lg overflow-hidden bg-muted mb-6 shadow-md">
              {r.clip ? (
                <LoopClip id={r.clip} alt={r.alt} />
              ) : (
                <img src={r.image} alt={r.alt} className="block w-full h-auto" loading="lazy" decoding="async" />
              )}
            </div>

            <p className="text-foreground/80 text-pretty leading-relaxed text-base">
              {r.body} <span className="font-bold text-foreground">{r.highlight}</span>
            </p>

            {r.quote && (
              <blockquote className="mt-5 border-l-4 border-[#DDA15E] bg-[#F4EFE3] rounded-r-lg px-4 py-3">
                <p className="text-sm italic text-foreground/85 leading-relaxed">&ldquo;{r.quote.text}&rdquo;</p>
                <p className="mt-1.5 text-xs font-bold text-foreground">{r.quote.who}</p>
              </blockquote>
            )}

          </div>
        ))}
      </section>

      {/* PRODUCT SECTION */}
      <section className="max-w-lg mx-auto px-4 pt-12 pb-4">
        <div className="text-center mb-8">
          <Badge className="bg-[#F4EFE3] text-[#4A3F35] hover:bg-[#F4EFE3] border border-[#D4C4B0] text-xs font-bold mb-5 px-4 py-1.5">
            {C.product.badge}
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance leading-tight">{C.product.headline}</h2>
          <p className="text-lg text-muted-foreground mb-6 text-pretty leading-relaxed max-w-md mx-auto">{C.product.desc}</p>
        </div>

        <div className="bg-card border-2 border-border rounded-2xl overflow-hidden shadow-lg">
          <div className="bg-gradient-to-r from-primary to-primary/90 text-primary-foreground text-center py-3 px-4">
            <p className="text-sm font-bold tracking-wide uppercase">{C.product.offerBanner}</p>
          </div>

          <div className="p-5">
            <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-white mb-4">
              <img src={C.product.thumbs[mainImg].src} alt={C.product.thumbs[mainImg].alt} className="w-full h-full object-contain" loading="lazy" />
            </div>

            <div className="grid gap-1.5 mb-5" style={{ gridTemplateColumns: `repeat(${C.product.thumbs.length}, minmax(0, 1fr))` }}>
              {C.product.thumbs.map((t, i) => (
                <button
                  key={t.src}
                  type="button"
                  onClick={() => setMainImg(i)}
                  aria-label={`Show ${t.alt}`}
                  className={`relative aspect-square rounded-md border-2 bg-muted overflow-hidden transition-colors ${
                    i === mainImg ? "border-primary" : "border-border hover:border-primary"
                  }`}
                >
                  <img src={t.src.replace("width=800", "width=160")} alt={t.alt} className="w-full h-full object-cover" loading="lazy" />
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 mb-5">
              {C.product.benefits.map(({ icon, text }) => {
                const Icon = ICONS[icon]
                return (
                  <div key={text} className="bg-[#F4EFE3] rounded-lg p-3.5 flex items-start gap-2.5">
                    <Icon className="w-5 h-5 flex-shrink-0 mt-0.5 text-[#C86F4C]" />
                    <p className="text-xs text-foreground font-semibold leading-snug">{text}</p>
                  </div>
                )
              })}
            </div>

            <a {...cta("product-card", "See Full Product Details")}>
              <Button
                variant="outline"
                size="lg"
                className="w-full border-2 border-foreground text-foreground font-bold hover:bg-muted bg-transparent py-6 rounded-lg"
              >
                See Full Product Details
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* REVIEWS: verbatim from the PDP */}
      <section className="max-w-lg mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2 text-balance leading-tight">{C.reviews.headline}</h2>
          <p className="text-sm text-muted-foreground">{C.reviews.sub}</p>
        </div>

        <div className="space-y-4">
          {C.reviews.items.map((r) => (
            <div key={r.body} className="bg-card border border-border rounded-lg p-5">
              {C.reviews.stars && (
                <div className="mb-2">
                  <Stars size="w-3.5 h-3.5" />
                </div>
              )}
              {r.title && <p className="text-sm font-bold text-foreground mb-2">&ldquo;{r.title}&rdquo;</p>}
              <p className="text-sm text-foreground/75 leading-relaxed mb-3">{r.body}</p>
              <span className="text-[10px] uppercase tracking-wider font-bold text-[#C86F4C] bg-[#C86F4C]/10 px-2 py-0.5 rounded">
                {r.who}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-lg mx-auto px-4 pt-8 pb-40">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance leading-tight">Common Questions</h2>
          <p className="text-base text-muted-foreground text-pretty max-w-md mx-auto">{C.faqSub}</p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {C.faq.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i + 1}`} className="bg-card border-2 border-border rounded-lg px-6 shadow-sm">
              <AccordionTrigger className="text-left font-bold text-foreground hover:no-underline py-5">{f.q}</AccordionTrigger>
              <AccordionContent className="text-foreground/80 leading-relaxed pb-5">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* STICKY CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#4A3F35]/95 backdrop-blur-md border-t-2 border-[#4A3F35] py-4 px-4 z-50 shadow-2xl">
        <div className="max-w-lg mx-auto">
          <a {...cta("sticky", C.sticky.cta)}>
            <Button
              size="lg"
              className="w-full bg-[#C86F4C] hover:bg-[#C86F4C]/90 text-white font-bold py-7 text-lg rounded-lg mb-2.5 shadow-lg transition-all hover:shadow-xl"
            >
              {C.sticky.cta}
            </Button>
          </a>
          <p className="text-center text-xs text-white/80 font-semibold">{C.sticky.line}</p>
        </div>
      </div>
    </div>
  )
}
