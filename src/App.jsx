import { useState, useEffect, useRef } from "react";
import {
  Phone, MessageCircle, MapPin, Star, StarOff,
  Menu, X, ChevronDown, ArrowRight,
  Check, Instagram, Award, Truck, Shield,
  Heart, Users, Clock, Mail, Eye,
  Home, Bed, Utensils, Paintbrush,
  Package, Settings, Layers, Sparkles, Coffee,
  ExternalLink, Send, LayoutGrid, Wand2,
  ChevronRight, Building2
} from "lucide-react";

/* ─── CONSTANTS ──────────────────────────────── */
const PHONE_D  = "0323 6044130";
const PHONE2_D = "0320 8666670";
const CALL     = "tel:+923236044130";
const WA       = "https://wa.me/923236044130";
const MAPS     = "https://maps.google.com/?q=D+Ground+Peoples+Colony+Faisalabad";
const INSTA    = "https://instagram.com/sheheryarshome";
const ADDR     = "D Ground, Hurrian Wala Chok, Block B, People's Colony No. 1, Faisalabad";

/* ─── IMAGES ─────────────────────────────────── */
const IMG = {
  hero:      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1600&q=80",
  sofa1:     "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700&q=80",
  sofa2:     "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=700&q=80",
  drawing1:  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=700&q=80",
  drawing2:  "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=700&q=80",
  dining1:   "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=700&q=80",
  dining2:   "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=700&q=80",
  bedroom1:  "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=700&q=80",
  bedroom2:  "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=700&q=80",
  bedroom3:  "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=700&q=80",
  table1:    "https://images.unsplash.com/photo-1549497538-303791108f95?w=700&q=80",
  chair1:    "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=700&q=80",
  curtain1:  "https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?w=700&q=80",
  interior1: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb3?w=700&q=80",
  interior2: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=700&q=80",
  interior3: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700&q=80",
};

/* ─── STYLES ─────────────────────────────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:'Plus Jakarta Sans',system-ui,sans-serif;background:#FAF8F5;color:#1A0F07;overflow-x:hidden}
img{max-width:100%;display:block}
button{font-family:inherit;cursor:pointer}
a{text-decoration:none;font-family:inherit}
input,select,textarea{font-family:inherit}
svg{display:block;flex-shrink:0}

:root{
  --cream:#FAF8F5;--beige:#F5EFE8;--bm:#EDE0D0;--bd:#D4C4B0;
  --bxl:#1A0C03;--bd2:#3D1F0D;--br:#6B3A1F;--brm:#8B5E3C;--brl:#B8845A;
  --g:#C9A84C;--gb:#E8C56A;--gp:#FBF3DF;
  --tx:#1A0F07;--txm:#4A3728;--txl:#8B7355;
  --wa:#25D366;
  --sh-sm:0 2px 12px rgba(61,31,13,.08);
  --sh-md:0 8px 32px rgba(61,31,13,.12);
  --sh-lg:0 20px 60px rgba(61,31,13,.18);
  --sh-g:0 12px 32px rgba(201,168,76,.35);
}

/* ── Animations ── */
@keyframes fadeUp{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:none}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes pulseWA{0%,100%{box-shadow:0 4px 20px rgba(37,211,102,.5),0 0 0 0 rgba(37,211,102,.4)}50%{box-shadow:0 4px 20px rgba(37,211,102,.5),0 0 0 14px rgba(37,211,102,0)}}
@keyframes pulseG{0%,100%{box-shadow:0 4px 20px rgba(201,168,76,.5),0 0 0 0 rgba(201,168,76,.35)}50%{box-shadow:0 4px 20px rgba(201,168,76,.5),0 0 0 14px rgba(201,168,76,0)}}
@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes slideDown{from{opacity:0;transform:translateY(-14px)}to{opacity:1;transform:none}}
@keyframes progress{from{width:0}to{width:var(--w)}}

.serif{font-family:'Cormorant Garamond',Georgia,serif}
.au{animation:fadeUp .8s cubic-bezier(.16,1,.3,1) both}
.ai{animation:fadeIn .6s ease both}
.d1{animation-delay:.1s}.d2{animation-delay:.2s}.d3{animation-delay:.3s}
.d4{animation-delay:.4s}.d5{animation-delay:.5s}
.sr{opacity:0;transform:translateY(28px);transition:opacity .65s cubic-bezier(.16,1,.3,1),transform .65s cubic-bezier(.16,1,.3,1)}
.sr.in{opacity:1;transform:none}
.sr.td1{transition-delay:.08s}.sr.td2{transition-delay:.16s}
.sr.td3{transition-delay:.24s}.sr.td4{transition-delay:.32s}

/* ── Layout ── */
.wrap{max-width:1200px;margin:0 auto;padding:0 32px}
.sec{padding:96px 0}
.sec-sm{padding:64px 0}
.page-in{animation:fadeIn .35s ease both}

/* ── Typography tags ── */
.tag{display:inline-flex;align-items:center;gap:6px;background:var(--gp);color:var(--g);font-size:11px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;padding:7px 16px;border-radius:100px;border:1px solid rgba(201,168,76,.3)}
.tag-dark{background:rgba(201,168,76,.15);border-color:rgba(201,168,76,.4);color:var(--gb)}
.divg{width:48px;height:3px;background:linear-gradient(90deg,var(--g),var(--gb));border-radius:2px;margin:16px auto 0}
.divgl{margin:16px 0 0}

/* ── Buttons ── */
.btn{display:inline-flex;align-items:center;gap:8px;border:none;font-weight:600;letter-spacing:.2px;transition:all .3s cubic-bezier(.16,1,.3,1);white-space:nowrap;border-radius:100px;line-height:1}
.btn-g{background:linear-gradient(135deg,var(--g),var(--gb));color:var(--bxl);padding:13px 26px;font-size:14px}
.btn-g:hover{transform:translateY(-3px);box-shadow:var(--sh-g)}
.btn-d{background:var(--bd2);color:var(--gb);padding:13px 26px;font-size:14px;border:2px solid var(--br)}
.btn-d:hover{background:var(--br);transform:translateY(-2px);box-shadow:0 8px 24px rgba(61,31,13,.35)}
.btn-o{background:transparent;color:var(--g);padding:12px 26px;font-size:14px;border:2px solid var(--g)}
.btn-o:hover{background:var(--g);color:var(--bxl);transform:translateY(-2px)}
.btn-wa{background:var(--wa);color:#fff;padding:13px 26px;font-size:14px}
.btn-wa:hover{background:#1db954;transform:translateY(-2px);box-shadow:0 8px 24px rgba(37,211,102,.35)}
.btn-sm{padding:10px 20px!important;font-size:13px!important}
.btn-xs{padding:8px 16px!important;font-size:12px!important}
.btn-full{width:100%;justify-content:center}

/* ── Nav ── */
.nav{position:fixed;top:0;left:0;right:0;z-index:200;padding:18px 0;transition:all .35s}
.nav.scrolled{background:rgba(250,248,245,.96);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);box-shadow:0 1px 32px rgba(30,14,5,.07);padding:12px 0}
.nav-inner{display:flex;align-items:center;justify-content:space-between;gap:16px}
.nav-link{background:none;border:none;font-size:14px;font-weight:500;color:var(--txm);padding:6px 0;position:relative;transition:color .2s}
.nav-link::after{content:'';position:absolute;bottom:-2px;left:0;right:0;height:2px;background:var(--g);transform:scaleX(0);transition:transform .25s;border-radius:1px}
.nav-link:hover,.nav-link.on{color:var(--bd2)}
.nav-link:hover::after,.nav-link.on::after{transform:scaleX(1)}
.nav-links{display:flex;gap:28px;align-items:center}
.nav-ctas{display:flex;gap:10px;align-items:center}
.nav-ham{display:none;background:none;border:none;padding:4px}
.nav-mobile{background:rgba(250,248,245,.98);backdrop-filter:blur(20px);padding:8px 20px 20px;animation:slideDown .3s ease;border-top:1px solid var(--bm)}

/* ── Floating Buttons ── */
.fb{position:fixed;right:24px;width:54px;height:54px;border-radius:50%;border:none;display:flex;align-items:center;justify-content:center;z-index:150;transition:transform .2s;color:#fff}
.fb:hover{transform:scale(1.1)}
.fb-wa{bottom:92px;background:var(--wa);animation:pulseWA 2.5s infinite}
.fb-call{bottom:22px;background:linear-gradient(135deg,var(--g),var(--gb));color:var(--bxl);animation:pulseG 2.5s infinite .6s}

/* ── Mobile Sticky Bar ── */
.mob-bar{display:none;position:fixed;bottom:0;left:0;right:0;background:var(--bxl);padding:10px 16px 14px;gap:10px;z-index:150;border-top:1px solid rgba(255,255,255,.06)}

/* ── Trust Bar ── */
.trust-bar{background:var(--bxl);padding:16px 0;overflow:hidden}
.trust-track{display:flex;animation:marquee 24s linear infinite;width:max-content}
.trust-track:hover{animation-play-state:paused}
.trust-item{display:flex;align-items:center;gap:10px;color:rgba(255,255,255,.8);font-size:13px;font-weight:500;padding:0 32px;border-right:1px solid rgba(201,168,76,.2);white-space:nowrap}

/* ── Hero ── */
.hero{min-height:100vh;position:relative;display:flex;align-items:center;overflow:hidden}
.hero-bg{position:absolute;inset:0;background:linear-gradient(140deg,#1A0C03 0%,#3D1F0D 40%,#5C3317 70%,#8B5E3C 100%)}
.hero-photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center;mix-blend-mode:overlay;opacity:.35}
.hero-overlay{position:absolute;inset:0;background:linear-gradient(90deg,rgba(26,12,3,.93) 0%,rgba(26,12,3,.78) 50%,rgba(26,12,3,.35) 100%)}
.hero-pat{position:absolute;inset:0;opacity:.03;background-image:url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23C9A84C' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")}
.hero-glow{position:absolute;top:-20%;right:-8%;width:560px;height:560px;background:radial-gradient(circle,rgba(201,168,76,.14) 0%,transparent 70%);pointer-events:none}
.hero-ring{position:absolute;border-radius:50%;border:1px solid rgba(201,168,76,.12);pointer-events:none}
.hero-content{display:flex;align-items:center;gap:48px;position:relative;z-index:10;width:100%;padding-top:120px;padding-bottom:80px}
.hero-text{flex:1;min-width:0}
.hero-btns{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:0}
.hero-stats{display:flex;flex-wrap:wrap;gap:32px;margin-top:44px}

/* ── Section header ── */
.sec-hdr{text-align:center;margin-bottom:56px}
.sec-hdr-l{text-align:left;margin-bottom:48px}

/* ── Card ── */
.card{background:#fff;border-radius:20px;border:1px solid var(--bd);transition:transform .4s cubic-bezier(.16,1,.3,1),box-shadow .4s,border-color .3s;overflow:hidden}
.card:hover{transform:translateY(-7px);box-shadow:var(--sh-lg);border-color:var(--g)}
.card-img-wrap{overflow:hidden;position:relative}
.card-img-wrap img{width:100%;height:100%;object-fit:cover;transition:transform .6s cubic-bezier(.16,1,.3,1)}
.card:hover .card-img-wrap img{transform:scale(1.07)}
.img-ov{position:absolute;bottom:0;left:0;right:0;height:60%;background:linear-gradient(to top,rgba(26,12,3,.7),transparent)}
.img-ov-ico{position:absolute;bottom:12px;left:14px;width:34px;height:34px;border-radius:50%;background:rgba(201,168,76,.9);display:flex;align-items:center;justify-content:center}

/* ── Why Card ── */
.why-card{background:#fff;border-radius:20px;padding:32px 24px;border:1px solid var(--bd);text-align:center;transition:transform .3s,box-shadow .3s,border-color .3s}
.why-card:hover{transform:translateY(-6px);box-shadow:0 16px 40px rgba(201,168,76,.12);border-color:var(--g)}
.why-ico{width:64px;height:64px;background:linear-gradient(135deg,var(--beige),var(--bm));border-radius:20px;display:flex;align-items:center;justify-content:center;margin:0 auto 20px;color:var(--brm);transition:all .3s}
.why-card:hover .why-ico{background:linear-gradient(135deg,var(--g),var(--gb));color:var(--bxl)}

/* ── Review Card ── */
.rev-card{background:#fff;border-radius:20px;padding:26px;border:1px solid var(--bd);transition:transform .3s,box-shadow .3s,border-color .3s}
.rev-card:hover{transform:translateY(-4px);box-shadow:0 12px 32px rgba(201,168,76,.12);border-color:var(--g)}

/* ── FAQ ── */
.faq-item{border:1.5px solid var(--bd);border-radius:14px;overflow:hidden;background:#fff;transition:border-color .3s;margin-bottom:10px}
.faq-item.open{border-color:var(--g)}
.faq-q{padding:20px 24px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;font-weight:600;font-size:15px;user-select:none;gap:16px;width:100%;background:none;border:none;text-align:left}
.faq-ico{flex-shrink:0;transition:transform .35s;color:var(--g)}
.faq-item.open .faq-ico{transform:rotate(180deg)}
.faq-a{max-height:0;overflow:hidden;background:var(--beige);font-size:14px;line-height:1.8;color:var(--txm);transition:max-height .4s ease,padding .3s;padding:0 24px}
.faq-a.open{max-height:200px;padding:16px 24px 22px}

/* ── Gallery ── */
.gal-item{border-radius:14px;overflow:hidden;position:relative;aspect-ratio:1;cursor:pointer}
.gal-item img{width:100%;height:100%;object-fit:cover;transition:transform .5s ease;display:block}
.gal-item:hover img{transform:scale(1.07)}
.gal-ov{position:absolute;inset:0;background:rgba(26,12,3,.75);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;opacity:0;transition:opacity .3s;padding:16px}
.gal-item:hover .gal-ov{opacity:1}

/* ── Filter Tabs ── */
.ftab{padding:9px 20px;border-radius:100px;border:1.5px solid var(--bd);background:#fff;font-size:13px;font-weight:600;color:var(--txm);transition:all .2s}
.ftab.on{background:var(--g);border-color:var(--g);color:var(--bxl)}
.ftab:hover:not(.on){border-color:var(--g);color:var(--g)}
.ftab-row{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-bottom:48px}

/* ── Stat card ── */
.stat-card{background:var(--gp);border:1px solid rgba(201,168,76,.25);border-radius:14px;padding:28px 20px;text-align:center}

/* ── Progress ── */
.prog-wrap{margin-bottom:16px}
.prog-track{height:6px;background:var(--bm);border-radius:3px;overflow:hidden;margin-top:8px}
.prog-fill{height:100%;background:linear-gradient(90deg,var(--g),var(--gb));border-radius:3px;width:0;transition:width 1.2s cubic-bezier(.16,1,.3,1)}

/* ── Form ── */
.f-label{display:block;font-size:13px;font-weight:600;color:var(--txm);margin-bottom:6px;letter-spacing:.2px}
.f-field{width:100%;padding:13px 16px;border:1.5px solid var(--bd);border-radius:10px;font-size:14px;background:#fff;color:var(--tx);outline:none;transition:border-color .2s,box-shadow .2s;-webkit-appearance:none;appearance:none}
.f-field:focus{border-color:var(--g);box-shadow:0 0 0 3px rgba(201,168,76,.1)}
select.f-field{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%238B7355' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 14px center;padding-right:38px}
.form-box{background:#fff;border:1px solid var(--bd);border-radius:24px;padding:36px;box-shadow:var(--sh-md)}

/* ── Grids — all responsive ── */
/* 4-col */
.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
/* 3-col */
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
/* 2-col */
.g2{display:grid;grid-template-columns:1fr 1fr;gap:32px}
/* Auto-fit min 260 */
.ga{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:24px}
/* 2-col form row */
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px}
/* About layout */
.about-layout{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:center}
/* Product card horizontal */
.prod-card{display:flex;overflow:hidden}
.prod-card-img{width:140px;flex-shrink:0;overflow:hidden;position:relative;background:var(--bm)}
.prod-card-body{padding:22px 22px 22px 20px;flex:1;min-width:0}
/* Contact layout */
.contact-layout{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:start}
/* Footer grid */
.footer-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:40px}
/* CTA banner */
.cta-banner{background:var(--gp);border:1px solid rgba(201,168,76,.28);border-radius:20px;padding:28px 36px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:20px;margin-top:48px}
/* 2-col stat */
.stat-g2{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px}
/* Location */
.loc-card{background:linear-gradient(135deg,var(--beige),var(--bm));border-radius:24px;padding:36px;border:1px solid var(--bd)}

/* ── Hero page bg ── */
.page-hero{position:relative;padding-top:140px;padding-bottom:80px;overflow:hidden}
.page-hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.page-hero-ov{position:absolute;inset:0;background:linear-gradient(135deg,rgba(26,12,3,.93),rgba(61,31,13,.86))}
.page-hero-inner{position:relative;z-index:2;text-align:center}

/* ── Footer ── */
.footer{background:var(--bxl)}
.foot-link{color:rgba(255,255,255,.5);font-size:14px;transition:color .2s;display:block;margin-bottom:9px;background:none;border:none;text-align:left;padding:0;line-height:1.5}
.foot-link:hover{color:var(--gb)}
.foot-social{width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;transition:all .2s;border:none;background:rgba(255,255,255,.07);color:rgba(255,255,255,.6)}
.foot-bottom{border-top:1px solid rgba(255,255,255,.06);margin-top:48px;padding-top:24px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px}

/* ── Scrollbar ── */
::-webkit-scrollbar{width:5px}
::-webkit-scrollbar-track{background:var(--cream)}
::-webkit-scrollbar-thumb{background:var(--bd);border-radius:3px}
::-webkit-scrollbar-thumb:hover{background:var(--g)}

/* ═══════════════════════════════════════
   RESPONSIVE BREAKPOINTS
   ═══════════════════════════════════════ */

/* ── Tablet 1024px ── */
@media(max-width:1024px){
  .wrap{padding:0 24px}
  .g4{grid-template-columns:1fr 1fr}
  .g3{grid-template-columns:1fr 1fr}
  .footer-grid{grid-template-columns:1fr 1fr;gap:32px}
  .hero-ring{display:none}
  .hero-content{gap:32px}
}

/* ── Tablet/Mobile 768px ── */
@media(max-width:768px){
  .wrap{padding:0 20px}
  .sec{padding:72px 0}
  .sec-sm{padding:52px 0}

  /* Grids → 1 col */
  .g4,.g3,.g2,.about-layout,.contact-layout{grid-template-columns:1fr}
  .ga{grid-template-columns:1fr 1fr}

  /* Hero stack */
  .hero-content{flex-direction:column;text-align:center;padding-top:100px;padding-bottom:64px}
  .hero-btns{justify-content:center}
  .hero-stats{justify-content:center}
  .hero-overlay{background:rgba(26,12,3,.88)}

  /* Nav */
  .nav-links,.nav-ctas{display:none!important}
  .nav-ham{display:block;color:inherit}

  /* Floating → hide, use mob-bar */
  .fb{display:none}
  .mob-bar{display:flex}
  body{padding-bottom:68px}

  /* Section headers */
  .sec-hdr{margin-bottom:40px}
  .sec-hdr-l{text-align:center}
  .divgl{margin:16px auto 0}

  /* CTA banner stack */
  .cta-banner{flex-direction:column;text-align:center}

  /* Product card → vertical */
  .prod-card{flex-direction:column}
  .prod-card-img{width:100%;height:180px}
  .prod-card-body{padding:20px}

  /* Footer */
  .footer-grid{grid-template-columns:1fr 1fr;gap:28px}
  .foot-bottom{flex-direction:column;text-align:center;gap:8px}
}

/* ── Mobile 600px ── */
@media(max-width:600px){
  .wrap{padding:0 16px}
  .sec{padding:60px 0}
  .ga{grid-template-columns:1fr}

  /* Hero */
  .hero{min-height:100svh}
  .hero-content{gap:24px}

  /* Typography */
  .btn-g,.btn-d,.btn-o,.btn-wa{padding:12px 22px;font-size:13px}

  /* Form row → 1 col */
  .form-row{grid-template-columns:1fr}

  /* About stat grid stays 2 col */

  /* FAQ */
  .faq-q{font-size:14px;padding:16px 18px}
  .faq-a{padding:0 18px}
  .faq-a.open{padding:14px 18px 18px}

  /* Page hero */
  .page-hero{padding-top:110px;padding-bottom:60px}

  /* Footer → 1 col */
  .footer-grid{grid-template-columns:1fr}
}

/* ── Small Mobile 400px ── */
@media(max-width:400px){
  .wrap{padding:0 14px}
  .hero-btns{flex-direction:column;align-items:center}
  .hero-btns .btn{width:100%;justify-content:center}
  .stat-g2{grid-template-columns:1fr}
  .ga{grid-template-columns:1fr}
}
`;

/* ─── HOOKS ──────────────────────────────────── */
function useScrollReveal(dep) {
  useEffect(() => {
    const els = document.querySelectorAll(".sr");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => { el.classList.remove("in"); obs.observe(el); });
    return () => obs.disconnect();
  }, [dep]);
}

/* ─── HELPERS ────────────────────────────────── */
const StarRow = ({ n = 5, sz = 16 }) => (
  <div style={{ display: "flex", gap: 2 }}>
    {Array.from({ length: 5 }, (_, i) =>
      i < Math.floor(n)
        ? <Star key={i} size={sz} fill="#F59E0B" color="#F59E0B" />
        : <StarOff key={i} size={sz} color="#D1A93040" />
    )}
  </div>
);

function AnimNum({ target, suffix = "" }) {
  const [v, setV] = useState(0);
  const ref = useRef();
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        let s = 0; const inc = target / 60;
        const t = setInterval(() => {
          s = Math.min(s + inc, target);
          setV(target > 10 ? Math.round(s) : Math.round(s * 10) / 10);
          if (s >= target) clearInterval(t);
        }, 25);
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref}>{v}{suffix}</span>;
}

function ProgBar({ label, pct }) {
  const ref = useRef();
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && ref.current) ref.current.style.width = pct + "%";
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current.closest(".prog-wrap"));
    return () => obs.disconnect();
  }, [pct]);
  return (
    <div className="prog-wrap">
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: "var(--txm)" }}>{label}</span>
        <span style={{ fontSize: 13, fontWeight: 700, color: "var(--g)" }}>{pct}%</span>
      </div>
      <div className="prog-track"><div className="prog-fill" ref={ref} /></div>
    </div>
  );
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`faq-item${open ? " open" : ""}`}>
      <button className="faq-q" onClick={() => setOpen(!open)}>
        <span>{q}</span>
        <ChevronDown size={20} className="faq-ico" />
      </button>
      <div className={`faq-a${open ? " open" : ""}`}>{a}</div>
    </div>
  );
}

/* Image card with fallback */
function CardImg({ src, alt, height = 200, Icon }) {
  const [err, setErr] = useState(false);
  return (
    <div className="card-img-wrap" style={{ height }}>
      {!err ? (
        <>
          <img src={src} alt={alt} loading="lazy" onError={() => setErr(true)}
            style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform .6s cubic-bezier(.16,1,.3,1)" }} />
          <div className="img-ov" />
          {Icon && <div className="img-ov-ico"><Icon size={17} color="var(--bxl)" strokeWidth={2} /></div>}
        </>
      ) : (
        <div style={{ width: "100%", height: "100%", background: "linear-gradient(135deg,var(--bd2),var(--brm))", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {Icon && <Icon size={56} color="rgba(255,255,255,.2)" strokeWidth={1} />}
        </div>
      )}
    </div>
  );
}

/* ─── NAV ─────────────────────────────────────── */
const NAV_LINKS = [["home","Home"],["about","About"],["products","Furniture"],["gallery","Gallery"],["reviews","Reviews"],["contact","Contact"]];

function Nav({ page, go }) {
  const [scrolled, setScrolled] = useState(false);
  const [mob, setMob] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const navigate = (id) => { go(id); setMob(false); };
  const light = scrolled || mob;
  return (
    <header className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="wrap">
        <div className="nav-inner">
          {/* Logo */}
          <button onClick={() => navigate("home")} style={{ background: "none", border: "none", display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 40, height: 40, background: "linear-gradient(135deg,var(--g),var(--gb))", borderRadius: 11, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Layers size={20} color="var(--bxl)" strokeWidth={2} />
            </div>
            <div>
              <div className="serif" style={{ fontSize: 15, fontWeight: 700, color: light ? "var(--bd2)" : "#fff", lineHeight: 1.15 }}>Furniture Store</div>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2, color: light ? "var(--g)" : "rgba(201,168,76,.9)" }}>BY SHEHERYAR</div>
            </div>
          </button>

          {/* Desktop Links */}
          <nav className="nav-links">
            {NAV_LINKS.map(([id, lbl]) => (
              <button key={id} className={`nav-link${page === id ? " on" : ""}`} onClick={() => navigate(id)}
                style={{ color: light ? undefined : page === id ? "#fff" : "rgba(255,255,255,.75)" }}>
                {lbl}
              </button>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="nav-ctas">
            <a href={CALL} className="btn btn-g btn-sm" style={{ gap: 6 }}><Phone size={15} strokeWidth={2.5} />{PHONE_D}</a>
            <a href={WA} target="_blank" rel="noreferrer" className="btn btn-wa btn-sm" style={{ gap: 6 }}><MessageCircle size={15} />WhatsApp</a>
          </div>

          {/* Hamburger */}
          <button className="nav-ham" onClick={() => setMob(!mob)} style={{ color: light ? "var(--bd2)" : "#fff" }}>
            {mob ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mob && (
        <div className="nav-mobile">
          {NAV_LINKS.map(([id, lbl]) => (
            <button key={id} onClick={() => navigate(id)}
              style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", background: "none", border: "none", padding: "14px 0", fontSize: 15, fontWeight: 500, color: page === id ? "var(--g)" : "var(--txm)", borderBottom: "1px solid var(--beige)" }}>
              {lbl} <ChevronRight size={16} color="var(--g)" />
            </button>
          ))}
          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
            <a href={CALL} className="btn btn-g" style={{ flex: 1, justifyContent: "center", gap: 6, fontSize: 13, padding: "12px 16px" }}><Phone size={15} strokeWidth={2.5} />Call</a>
            <a href={WA} target="_blank" rel="noreferrer" className="btn btn-wa" style={{ flex: 1, justifyContent: "center", gap: 6, fontSize: 13, padding: "12px 16px" }}><MessageCircle size={15} />WhatsApp</a>
          </div>
        </div>
      )}
    </header>
  );
}

const FloatBtns = () => (
  <>
    <a href={WA} target="_blank" rel="noreferrer" className="fb fb-wa" aria-label="WhatsApp"><MessageCircle size={24} strokeWidth={2} /></a>
    <a href={CALL} className="fb fb-call" aria-label="Call"><Phone size={22} strokeWidth={2.5} /></a>
  </>
);
const MobBar = () => (
  <div className="mob-bar">
    <a href={CALL} className="btn btn-g btn-full" style={{ flex: 1, gap: 7, fontSize: 13, padding: "12px 16px" }}><Phone size={16} strokeWidth={2.5} />{PHONE_D}</a>
    <a href={WA} target="_blank" rel="noreferrer" className="btn btn-wa btn-full" style={{ flex: 1, gap: 7, fontSize: 13, padding: "12px 16px" }}><MessageCircle size={16} />WhatsApp</a>
  </div>
);

/* ─── FOOTER ─────────────────────────────────── */
function Footer({ go }) {
  const cats = ["Sofa Sets","Drawing Room","Dining Sets","Bedroom","Tables","Chairs","Curtains","Custom Interiors"];
  return (
    <footer className="footer" style={{ paddingTop: 72, paddingBottom: 72 }}>
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
              <div style={{ width: 42, height: 42, background: "linear-gradient(135deg,var(--g),var(--gb))", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Layers size={20} color="var(--bxl)" />
              </div>
              <div>
                <div className="serif" style={{ fontSize: 15, fontWeight: 700, color: "#fff", lineHeight: 1.15 }}>Furniture Store</div>
                <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2, color: "var(--g)" }}>BY SHEHERYAR</div>
              </div>
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.8, color: "rgba(255,255,255,.45)", marginBottom: 20 }}>
              Faisalabad's trusted destination for premium, modern, and luxury home furniture.
            </p>
            <div style={{ display: "flex", gap: 8 }}>
              {[[INSTA,Instagram],[WA,MessageCircle],[CALL,Phone]].map(([href,Icon],i) => (
                <a key={i} href={href} target={href.startsWith("http")?"_blank":undefined} rel="noreferrer" className="foot-social"><Icon size={16} /></a>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,.8)", letterSpacing: 2, textTransform: "uppercase", marginBottom: 18 }}>Quick Links</div>
            {NAV_LINKS.map(([id,lbl]) => <button key={id} className="foot-link" onClick={() => go(id)}>{lbl}</button>)}
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,.8)", letterSpacing: 2, textTransform: "uppercase", marginBottom: 18 }}>Categories</div>
            {cats.map(c => <div key={c} className="foot-link" style={{ cursor: "default" }}>{c}</div>)}
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,.8)", letterSpacing: 2, textTransform: "uppercase", marginBottom: 18 }}>Contact</div>
            {[[MapPin,ADDR],[Phone,PHONE_D],[Phone,PHONE2_D]].map(([Icon,val],i) => (
              <div key={i} style={{ display: "flex", gap: 10, marginBottom: 14, alignItems: "flex-start" }}>
                <Icon size={14} color="var(--g)" style={{ marginTop: 2, flexShrink: 0 }} />
                <span style={{ fontSize: 13, color: "rgba(255,255,255,.5)", lineHeight: 1.6 }}>{val}</span>
              </div>
            ))}
            <a href={WA} target="_blank" rel="noreferrer" style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <MessageCircle size={14} color="var(--wa)" />
              <span style={{ fontSize: 13, color: "var(--wa)", fontWeight: 600 }}>WhatsApp Us</span>
            </a>
          </div>
        </div>
        <div className="foot-bottom">
          <p style={{ fontSize: 12, color: "rgba(255,255,255,.25)" }}>© 2025 Furniture Store By Sheheryar · Premium Furniture in Faisalabad</p>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,.25)" }}>D Ground, People's Colony, Faisalabad 38000</p>
        </div>
      </div>
    </footer>
  );
}

/* ─── DATA ───────────────────────────────────── */
const CATEGORIES = [
  { Icon: Layers,     img: IMG.sofa1,     name: "Sofa Sets",         desc: "Premium modern sofa sets for lounges and drawing rooms." },
  { Icon: Home,       img: IMG.drawing1,  name: "Drawing Room",      desc: "Luxury drawing room furniture with stylish seating." },
  { Icon: Utensils,   img: IMG.dining1,   name: "Dining Sets",       desc: "Ashwood matte finish dining tables and luxury setups." },
  { Icon: Bed,        img: IMG.bedroom1,  name: "Bedroom Furniture", desc: "Beds, wardrobes, dressing tables and complete bedroom sets." },
  { Icon: Coffee,     img: IMG.table1,    name: "Tables",            desc: "Coffee tables, kidney tables and custom center tables." },
  { Icon: Package,    img: IMG.chair1,    name: "Chairs",            desc: "Peeri chairs, accent chairs and modern seating options." },
  { Icon: Paintbrush, img: IMG.curtain1,  name: "Curtains & Canvas", desc: "Premium curtains, canvas walls and room interior styling." },
  { Icon: Sparkles,   img: IMG.interior1, name: "Custom Interiors",  desc: "Full home setup and personalized interior solutions." },
];

const WHY = [
  { Icon: Shield,   title: "Premium Quality",       desc: "Finest materials and craftsmanship in every piece of furniture." },
  { Icon: Sparkles, title: "Modern Designs",         desc: "Contemporary luxury designs that elevate any room's aesthetic." },
  { Icon: Settings, title: "Custom Orders",          desc: "Personalized furniture crafted to your specifications and style." },
  { Icon: MapPin,   title: "Showroom in Faisalabad", desc: "Visit our showroom at D Ground, People's Colony, Faisalabad." },
  { Icon: Truck,    title: "Delivery & Setup",       desc: "Professional delivery and installation across Faisalabad." },
  { Icon: Award,    title: "4.8 Google Rating",      desc: "Trusted by 59+ satisfied customers across Faisalabad." },
];

const REVIEWS = [
  { name: "Ahmad Malik",  area: "Model City",      r: 5, text: "Excellent quality and modern designs. The sofa set is exactly what we wanted. Professional team and smooth delivery." },
  { name: "Fatima Riaz",  area: "People's Colony", r: 5, text: "Best furniture store in Faisalabad! Great premium finishing and the staff helped us choose perfectly." },
  { name: "Usman Tariq",  area: "Abdullah Garden", r: 5, text: "Beautiful dining set and professional service. The ashwood matte finish looks stunning. Highly recommend!" },
  { name: "Sara Khan",    area: "D Ground Area",   r: 5, text: "Complete bedroom setup done. Quality is outstanding and price was very reasonable. Will visit again!" },
  { name: "Bilal Ahmed",  area: "Faisalabad",      r: 5, text: "The custom sofa design turned out amazing. They understood exactly what we needed. Very happy!" },
  { name: "Nadia Hassan", area: "Model Town",      r: 5, text: "Visited for curtains and wall styling. Completely transformed our living area. Highly professional!" },
];

const PROJECTS = [
  { Icon: Layers,     img: IMG.sofa2,     title: "Modern Sofa Set",    loc: "Model City, Faisalabad", desc: "Abstract print sofa with luxury finishing." },
  { Icon: Utensils,   img: IMG.dining2,   title: "Ashwood Dining Set", loc: "Abdullah Garden",        desc: "Premium 6-seater dining set with stylish chairs." },
  { Icon: Home,       img: IMG.drawing2,  title: "Drawing Room Setup", loc: "People's Colony",        desc: "Luxury drawing room with custom sofa and table." },
  { Icon: Bed,        img: IMG.bedroom2,  title: "Complete Bedroom",   loc: "D Ground Area",          desc: "Full bedroom set with bed, wardrobe and dresser." },
  { Icon: Paintbrush, img: IMG.curtain1,  title: "Canvas & Curtains",  loc: "Model Town, Faisalabad", desc: "Premium curtains and canvas wall styling." },
  { Icon: Sparkles,   img: IMG.interior2, title: "Full Home Setup",    loc: "Faisalabad City",        desc: "Complete home interior from lounge to bedroom." },
];

const FAQS = [
  { q: "Where is Furniture Store By Sheheryar located?", a: "We are at D Ground, Hurrian Wala Chok, Block B, People's Colony No. 1, Faisalabad, 38000. Easy to find with free parking available at the showroom." },
  { q: "Do you offer custom furniture designs?", a: "Yes! We specialize in custom furniture including sofas, dining sets, drawing room furniture, and complete interior styling tailored to your taste and budget." },
  { q: "How can I check prices or get a quote?", a: `Call or WhatsApp us at ${PHONE_D}. Share your requirements and we'll provide pricing, availability, and customization options right away.` },
  { q: "Do you have modern dining sets?", a: "Absolutely. We offer modern dining sets including premium ashwood matte finish designs, glass-top dining tables, and luxury custom dining setups for 4, 6, and 8 persons." },
  { q: "Can I visit the showroom before ordering?", a: "Yes, you're welcome to visit our showroom at D Ground, Faisalabad anytime during business hours. See and feel the furniture before you decide." },
  { q: "Do you provide complete room setup services?", a: "Yes! We handle full home setups — drawing rooms, dining rooms, bedrooms, curtains, canvas walls, and complete interior styling solutions under one roof." },
];

const TRUST_ITEMS = [
  { Icon: Star, text: "4.8 Google Rating" },
  { Icon: Users, text: "59+ Customer Reviews" },
  { Icon: MapPin, text: "D Ground, Faisalabad" },
  { Icon: Shield, text: "Premium Modern Furniture" },
  { Icon: Settings, text: "Custom Interior Solutions" },
  { Icon: Truck, text: "Delivery & Setup Service" },
  { Icon: Award, text: "Best Furniture in Faisalabad" },
  { Icon: Heart, text: "Family-Trusted Since Years" },
];

const GAL_DATA = [
  { img: IMG.sofa1,     cat: "sofas",   label: "Modern L-Shape Sofa",   Icon: Layers },
  { img: IMG.dining1,   cat: "dining",  label: "Ashwood Dining Set",     Icon: Utensils },
  { img: IMG.bedroom1,  cat: "bedroom", label: "King Size Bedroom",      Icon: Bed },
  { img: IMG.drawing1,  cat: "drawing", label: "Drawing Room Setup",     Icon: Home },
  { img: IMG.table1,    cat: "tables",  label: "Glass Center Table",     Icon: Coffee },
  { img: IMG.chair1,    cat: "chairs",  label: "Peeri Chair Collection", Icon: Package },
  { img: IMG.curtain1,  cat: "interior",label: "Curtain Wall Styling",   Icon: Paintbrush },
  { img: IMG.interior1, cat: "interior",label: "Full Home Setup",        Icon: Sparkles },
  { img: IMG.sofa2,     cat: "sofas",   label: "Abstract Print Sofa",    Icon: Layers },
  { img: IMG.dining2,   cat: "dining",  label: "6-Seater Dining Set",    Icon: Utensils },
  { img: IMG.bedroom2,  cat: "bedroom", label: "Wardrobe & Dresser",     Icon: Bed },
  { img: IMG.interior3, cat: "drawing", label: "Luxury Drawing Room",    Icon: Home },
];

const PROD_CATS = [
  { Icon: Layers,     img: IMG.sofa1,     name: "Sofa Sets",         features: ["Drawing room sofas","L-shaped sofas","Corner sofas","Abstract print fabric","Custom sizing available"] },
  { Icon: Home,       img: IMG.drawing1,  name: "Drawing Room",      features: ["Complete drawing room sets","Luxury seating","Glass + wood combinations","Modern & classic styles"] },
  { Icon: Utensils,   img: IMG.dining1,   name: "Dining Sets",       features: ["4, 6, 8 seater tables","Ashwood matte finish","Glass top tables","Custom dining chairs"] },
  { Icon: Bed,        img: IMG.bedroom1,  name: "Bedroom Furniture", features: ["Double & single beds","Wardrobes & almirahs","Dressing tables","Side tables & sets"] },
  { Icon: Coffee,     img: IMG.table1,    name: "Tables",            features: ["Center tables","Kidney tables","Coffee tables","Glass top tables","Custom shapes"] },
  { Icon: Package,    img: IMG.chair1,    name: "Chairs",            features: ["Peeri chairs","Accent chairs","Wooden chairs","Dining chairs","Custom upholstery"] },
  { Icon: Paintbrush, img: IMG.curtain1,  name: "Curtains & Canvas", features: ["Premium curtains","Canvas wall art","Room styling","Fabric selection","Professional fitting"] },
  { Icon: Sparkles,   img: IMG.interior1, name: "Custom Interiors",  features: ["Full home setups","Room-by-room styling","Custom furniture design","Interior consultation"] },
];

/* ─── HOME PAGE ──────────────────────────────── */
function HomePage({ go }) {
  const [fSub, setFSub] = useState(false);
  const [fd, setFd] = useState({ name:"", phone:"", type:"", budget:"", msg:"" });
  const oc = (k,v) => setFd(p=>({...p,[k]:v}));

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" />
        <img src={IMG.hero} alt="Luxury furniture showroom Faisalabad" className="hero-photo" />
        <div className="hero-overlay" />
        <div className="hero-pat" />
        <div className="hero-glow" />
        <div className="hero-ring" style={{ top:"8%", right:"6%", width:360, height:360 }} />
        <div className="hero-ring" style={{ top:"16%", right:"12%", width:220, height:220 }} />

        <div className="wrap" style={{ width:"100%" }}>
          <div className="hero-content">
            <div className="hero-text">
              <div className="au" style={{ marginBottom: 18 }}>
                <div className="tag tag-dark"><Star size={11} fill="var(--gb)" color="var(--gb)" />Rated 4.8 by 59+ Customers in Faisalabad</div>
              </div>
              <h1 className="serif au d1" style={{ fontSize:"clamp(36px,5.5vw,70px)", fontWeight:700, color:"#fff", lineHeight:1.08, marginBottom:20 }}>
                Modern &amp; Luxury<br />
                <span style={{ color:"var(--gb)" }}>Furniture Store</span><br />
                in Faisalabad
              </h1>
              <p className="au d2" style={{ fontSize:"clamp(14px,1.8vw,17px)", color:"rgba(255,255,255,.68)", lineHeight:1.78, marginBottom:32, maxWidth:520 }}>
                Visit Furniture Store By Sheheryar at D Ground, Faisalabad for premium sofas, dining sets, bedroom furniture, drawing room furniture, curtains &amp; complete home styling.
              </p>
              <div className="hero-btns au d3">
                <a href={CALL} className="btn btn-g" style={{ gap:7 }}><Phone size={16} strokeWidth={2.5} />Call Now</a>
                <a href={WA} target="_blank" rel="noreferrer" className="btn btn-wa" style={{ gap:7 }}><MessageCircle size={16} />WhatsApp for Price</a>
                <button onClick={() => go("contact")} className="btn btn-o" style={{ gap:7 }}><MapPin size={16} />Visit Showroom</button>
              </div>
              <div className="hero-stats au d4">
                {[["4.8","Google Rating"],["59+","Reviews"],["D Ground","Faisalabad"],["100%","Custom Orders"]].map(([v,l]) => (
                  <div key={l}>
                    <div className="serif" style={{ fontSize:"clamp(18px,2.5vw,26px)", fontWeight:700, color:"var(--gb)" }}>{v}</div>
                    <div style={{ fontSize:12, color:"rgba(255,255,255,.45)", fontWeight:500, marginTop:2 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <svg style={{ position:"absolute", bottom:-1, left:0, right:0, width:"100%" }} viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none">
          <path d="M0 80L1440 80L1440 18C1200 68 960 0 720 38C480 76 240 0 0 48Z" fill="#FAF8F5" />
        </svg>
      </section>

      {/* TRUST BAR */}
      <div className="trust-bar">
        <div style={{ overflow:"hidden" }}>
          <div className="trust-track">
            {[...Array(2)].map((_,ri) =>
              TRUST_ITEMS.map(({ Icon, text }, i) => (
                <div key={`${ri}-${i}`} className="trust-item"><Icon size={14} color="var(--g)" />{text}</div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* CATEGORIES */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-hdr">
            <div className="sr tag"><LayoutGrid size={11} />Our Furniture Categories</div>
            <h2 className="sr td1 serif" style={{ fontSize:"clamp(26px,4vw,46px)", fontWeight:700, marginTop:16, color:"var(--bd2)", lineHeight:1.15 }}>
              Premium Furniture for Every<br />Room in Your Home
            </h2>
            <div className="divg sr td2" />
          </div>
          <div className="ga">
            {CATEGORIES.map(({ Icon, img, name, desc }, i) => (
              <div key={name} className={`card sr td${(i%4)+1}`}>
                <CardImg src={img} alt={`${name} in Faisalabad`} height={200} Icon={Icon} />
                <div style={{ padding:"20px 22px 24px" }}>
                  <h3 style={{ fontSize:16, fontWeight:700, color:"var(--bd2)", marginBottom:8 }}>{name}</h3>
                  <p style={{ fontSize:13, color:"var(--txl)", lineHeight:1.68, marginBottom:16 }}>{desc}</p>
                  <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                    <a href={WA} target="_blank" rel="noreferrer" className="btn btn-g btn-xs" style={{ gap:5 }}><MessageCircle size={12} />Ask Price</a>
                    <button onClick={() => go("contact")} className="btn btn-o btn-xs" style={{ gap:5 }}><Settings size={12} />Customize</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="sec" style={{ background:"var(--beige)" }}>
        <div className="wrap">
          <div className="sec-hdr">
            <div className="sr tag"><Award size={11} />Why Choose Us</div>
            <h2 className="sr td1 serif" style={{ fontSize:"clamp(24px,4vw,44px)", fontWeight:700, marginTop:16, color:"var(--bd2)", lineHeight:1.15 }}>
              Why Faisalabad Families<br />Trust Us for Their Homes
            </h2>
            <div className="divg sr td2" />
          </div>
          <div className="g3" style={{ gap:20 }}>
            {WHY.map(({ Icon, title, desc }, i) => (
              <div key={title} className={`why-card sr td${(i%3)+1}`}>
                <div className="why-ico"><Icon size={26} strokeWidth={1.8} /></div>
                <h3 style={{ fontSize:16, fontWeight:700, color:"var(--bd2)", marginBottom:10 }}>{title}</h3>
                <p style={{ fontSize:13, color:"var(--txl)", lineHeight:1.68 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RECENT PROJECTS */}
      <section className="sec">
        <div className="wrap">
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom:48, flexWrap:"wrap", gap:16 }}>
            <div>
              <div className="sr tag"><Eye size={11} />Client Diaries</div>
              <h2 className="sr td1 serif" style={{ fontSize:"clamp(24px,3.5vw,40px)", fontWeight:700, marginTop:14, color:"var(--bd2)", lineHeight:1.2 }}>
                Recent Projects &amp;<br />Delivered Setups
              </h2>
              <div className="divgl divg sr td2" />
            </div>
            <button onClick={() => go("gallery")} className="sr btn btn-o" style={{ gap:7 }}>View Full Gallery <ArrowRight size={16} /></button>
          </div>
          <div className="g3" style={{ gap:20 }}>
            {PROJECTS.map(({ Icon, img, title, loc, desc }, i) => (
              <div key={title} className={`card sr td${(i%3)+1}`}>
                <CardImg src={img} alt={`${title} Faisalabad`} height={200} Icon={Icon} />
                <div style={{ padding:"18px 20px 22px" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:5, marginBottom:6 }}>
                    <MapPin size={12} color="var(--g)" />
                    <span style={{ fontSize:11, color:"var(--g)", fontWeight:700, letterSpacing:1, textTransform:"uppercase" }}>{loc}</span>
                  </div>
                  <h3 style={{ fontSize:15, fontWeight:700, color:"var(--bd2)", marginBottom:7 }}>{title}</h3>
                  <p style={{ fontSize:13, color:"var(--txl)", lineHeight:1.65, marginBottom:14 }}>{desc}</p>
                  <a href={WA} target="_blank" rel="noreferrer" className="btn btn-g btn-xs" style={{ gap:5 }}><MessageCircle size={12} />Get Similar Design</a>
                </div>
              </div>
            ))}
          </div>
          <div className="sr cta-banner">
            <div>
              <div style={{ fontWeight:700, fontSize:16, color:"var(--bd2)", marginBottom:4 }}>Want a similar setup for your home?</div>
              <div style={{ fontSize:13, color:"var(--txm)" }}>WhatsApp or call us for a free consultation and quote.</div>
            </div>
            <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
              <a href={WA} target="_blank" rel="noreferrer" className="btn btn-wa btn-sm" style={{ gap:6 }}><MessageCircle size={14} />WhatsApp for Quote</a>
              <a href={CALL} className="btn btn-g btn-sm" style={{ gap:6 }}><Phone size={14} strokeWidth={2.5} />Call Now</a>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="sec" style={{ background:"var(--beige)" }}>
        <div className="wrap">
          <div className="sec-hdr">
            <div className="sr tag"><Star size={11} fill="var(--g)" color="var(--g)" />Customer Reviews</div>
            <h2 className="sr td1 serif" style={{ fontSize:"clamp(24px,4vw,42px)", fontWeight:700, marginTop:14, color:"var(--bd2)", lineHeight:1.15 }}>
              Rated 4.8 Stars by Local<br />Faisalabad Customers
            </h2>
            <div className="divg sr td2" style={{ marginBottom:24 }} />
            <div className="sr td2" style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:16, flexWrap:"wrap" }}>
              <StarRow n={4.8} sz={26} />
              <span className="serif" style={{ fontSize:46, fontWeight:700, color:"var(--g)", lineHeight:1 }}>4.8</span>
              <div style={{ textAlign:"left" }}>
                <div style={{ fontWeight:700, color:"var(--bd2)", fontSize:15 }}>Excellent Rating</div>
                <div style={{ fontSize:13, color:"var(--txl)" }}>Based on 59 Google Reviews</div>
              </div>
            </div>
          </div>
          <div className="g3" style={{ gap:20 }}>
            {REVIEWS.map((r,i) => (
              <div key={r.name} className={`rev-card sr td${(i%3)+1}`}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:11 }}>
                    <div style={{ width:44, height:44, borderRadius:"50%", background:"linear-gradient(135deg,var(--g),var(--gb))", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, fontWeight:700, color:"var(--bxl)", flexShrink:0 }}>{r.name[0]}</div>
                    <div>
                      <div style={{ fontWeight:700, fontSize:14, color:"var(--bd2)" }}>{r.name}</div>
                      <div style={{ display:"flex", alignItems:"center", gap:4, fontSize:12, color:"var(--txl)" }}><MapPin size={11} />{r.area}</div>
                    </div>
                  </div>
                  <div style={{ fontSize:10, fontWeight:700, color:"var(--g)", letterSpacing:.5 }}>GOOGLE</div>
                </div>
                <StarRow n={r.r} sz={14} />
                <p style={{ fontSize:13, color:"var(--txm)", lineHeight:1.74, marginTop:12, marginBottom:12 }}>"{r.text}"</p>
                <div style={{ display:"flex", alignItems:"center", gap:5, fontSize:11, color:"#16a34a", fontWeight:700 }}><Check size={12} strokeWidth={2.5} />Verified Customer</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEAD FORM */}
      <section className="sec">
        <div className="wrap">
          <div className="g2" style={{ gap:56, alignItems:"center" }}>
            <div>
              <div className="sr tag"><Mail size={11} />Get in Touch</div>
              <h2 className="sr td1 serif" style={{ fontSize:"clamp(24px,3.5vw,40px)", fontWeight:700, marginTop:14, color:"var(--bd2)", lineHeight:1.15 }}>
                Need Help Choosing<br />the Right Furniture?
              </h2>
              <div className="divgl divg sr td2" style={{ marginBottom:24 }} />
              <p className="sr td2" style={{ fontSize:15, color:"var(--txm)", lineHeight:1.8, marginBottom:28 }}>
                Share your requirements and our team will help you with the best furniture options, pricing, and customization details for your home.
              </p>
              <div className="sr td3">
                {[[Phone,"Call / WhatsApp",`${PHONE_D} · ${PHONE2_D}`],[MapPin,"Showroom",ADDR.substring(0,40)+"..."],[Clock,"Business Hours","Open Daily — Visit or Call Anytime"]].map(([Icon,lbl,val]) => (
                  <div key={lbl} style={{ display:"flex", gap:14, marginBottom:20, alignItems:"flex-start" }}>
                    <div style={{ width:44, height:44, borderRadius:12, background:"var(--gp)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, color:"var(--g)" }}><Icon size={18} /></div>
                    <div>
                      <div style={{ fontSize:11, fontWeight:700, color:"var(--txl)", letterSpacing:1.5, textTransform:"uppercase", marginBottom:4 }}>{lbl}</div>
                      <div style={{ fontSize:14, fontWeight:600, color:"var(--bd2)" }}>{val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="sr td1">
              <div className="form-box">
                {fSub ? (
                  <div style={{ textAlign:"center", padding:"40px 20px" }}>
                    <div style={{ width:72, height:72, borderRadius:"50%", background:"linear-gradient(135deg,#dcfce7,#bbf7d0)", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 20px" }}>
                      <Check size={32} color="#16a34a" strokeWidth={2.5} />
                    </div>
                    <h3 className="serif" style={{ fontSize:24, fontWeight:700, color:"var(--bd2)", marginBottom:10 }}>Request Sent!</h3>
                    <p style={{ fontSize:14, color:"var(--txm)", lineHeight:1.72, marginBottom:24 }}>Thank you! We'll contact you shortly. For faster response, WhatsApp us directly.</p>
                    <a href={WA} target="_blank" rel="noreferrer" className="btn btn-wa btn-full" style={{ gap:7 }}><MessageCircle size={16} />WhatsApp Now</a>
                  </div>
                ) : (
                  <form onSubmit={e => { e.preventDefault(); setFSub(true); }}>
                    <h3 className="serif" style={{ fontSize:22, fontWeight:700, color:"var(--bd2)", marginBottom:22 }}>Request a Callback</h3>
                    <div className="form-row">
                      <div><label className="f-label">Your Name</label><input className="f-field" placeholder="Ahmad Khan" value={fd.name} onChange={e=>oc("name",e.target.value)} required /></div>
                      <div><label className="f-label">Phone Number</label><input className="f-field" placeholder="0300 0000000" value={fd.phone} onChange={e=>oc("phone",e.target.value)} required /></div>
                    </div>
                    <div style={{ marginBottom:14 }}>
                      <label className="f-label">Furniture Interested In</label>
                      <select className="f-field" value={fd.type} onChange={e=>oc("type",e.target.value)}>
                        <option value="">Select a category</option>
                        {["Sofa Sets","Drawing Room","Dining Sets","Bedroom","Tables","Chairs","Curtains","Custom Interior","Other"].map(o=><option key={o}>{o}</option>)}
                      </select>
                    </div>
                    <div style={{ marginBottom:14 }}>
                      <label className="f-label">Budget Range</label>
                      <select className="f-field" value={fd.budget} onChange={e=>oc("budget",e.target.value)}>
                        <option value="">Select budget</option>
                        {["Under PKR 50,000","PKR 50,000 – 1 Lac","PKR 1 – 2 Lac","PKR 2 – 5 Lac","Above PKR 5 Lac"].map(o=><option key={o}>{o}</option>)}
                      </select>
                    </div>
                    <div style={{ marginBottom:20 }}>
                      <label className="f-label">Message</label>
                      <textarea className="f-field" rows={3} placeholder="Describe your requirements..." value={fd.msg} onChange={e=>oc("msg",e.target.value)} style={{ resize:"vertical" }} />
                    </div>
                    <button type="submit" className="btn btn-g btn-full" style={{ gap:8, padding:"14px", fontSize:15 }}><Send size={16} />Request a Callback</button>
                    <p style={{ textAlign:"center", fontSize:12, color:"var(--txl)", marginTop:12 }}>Or WhatsApp: <a href={WA} target="_blank" rel="noreferrer" style={{ color:"var(--wa)", fontWeight:600 }}>{PHONE_D}</a></p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="sec-sm" style={{ background:"var(--beige)" }}>
        <div className="wrap">
          <div className="sec-hdr">
            <div className="sr tag"><MapPin size={11} />Find Us</div>
            <h2 className="sr td1 serif" style={{ fontSize:"clamp(22px,3.5vw,38px)", fontWeight:700, marginTop:14, color:"var(--bd2)" }}>Visit Our Showroom</h2>
          </div>
          <div className="g2" style={{ gap:28, alignItems:"center" }}>
            <div className="sr loc-card">
              <div style={{ width:52, height:52, background:"linear-gradient(135deg,var(--g),var(--gb))", borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:18 }}>
                <MapPin size={24} color="var(--bxl)" strokeWidth={2} />
              </div>
              <h3 className="serif" style={{ fontSize:20, fontWeight:700, color:"var(--bd2)", marginBottom:8 }}>Furniture Store By Sheheryar</h3>
              <p style={{ fontSize:14, color:"var(--txm)", lineHeight:1.78, marginBottom:24 }}>{ADDR}</p>
              <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
                <a href={CALL} className="btn btn-g btn-sm" style={{ gap:6 }}><Phone size={14} strokeWidth={2.5} />Call</a>
                <a href={WA} target="_blank" rel="noreferrer" className="btn btn-wa btn-sm" style={{ gap:6 }}><MessageCircle size={14} />WhatsApp</a>
                <a href={MAPS} target="_blank" rel="noreferrer" className="btn btn-o btn-sm" style={{ gap:6 }}><MapPin size={14} />Directions</a>
              </div>
            </div>
            <div className="sr td1" style={{ borderRadius:24, overflow:"hidden", position:"relative", height:280 }}>
              <img src={IMG.interior3} alt="Furniture showroom Faisalabad" loading="lazy" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
              <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top,rgba(26,12,3,.8),transparent)" }} />
              <div style={{ position:"absolute", bottom:20, left:20, right:20 }}>
                <div className="serif" style={{ fontSize:18, fontWeight:600, color:"#fff", marginBottom:6 }}>D Ground, Hurrian Wala Chok</div>
                <div style={{ fontSize:13, color:"rgba(255,255,255,.65)", marginBottom:12 }}>People's Colony No. 1, Faisalabad</div>
                <a href={MAPS} target="_blank" rel="noreferrer" className="btn btn-g btn-xs" style={{ gap:5 }}>Open in Maps <ExternalLink size={12} /></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-hdr">
            <div className="sr tag">Frequently Asked</div>
            <h2 className="sr td1 serif" style={{ fontSize:"clamp(22px,3.5vw,38px)", fontWeight:700, marginTop:14, color:"var(--bd2)" }}>Common Questions</h2>
            <div className="divg sr td2" />
          </div>
          <div style={{ maxWidth:760, margin:"0 auto" }}>
            {FAQS.map((f,i) => <div key={i} className="sr"><FaqItem q={f.q} a={f.a} /></div>)}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{ position:"relative", padding:"80px 0", overflow:"hidden" }}>
        <img src={IMG.drawing2} alt="Luxury furniture" style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover" }} />
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(135deg,rgba(26,12,3,.94),rgba(61,31,13,.88))" }} />
        <div className="wrap" style={{ textAlign:"center", position:"relative", zIndex:2 }}>
          <div className="sr tag tag-dark"><Sparkles size={11} />Upgrade Your Home</div>
          <h2 className="sr td1 serif" style={{ fontSize:"clamp(24px,4vw,50px)", fontWeight:700, marginTop:16, marginBottom:14, color:"#fff", lineHeight:1.12 }}>
            Premium Furniture for<br />Your Dream Home in Faisalabad
          </h2>
          <p className="sr td2" style={{ fontSize:"clamp(14px,1.6vw,16px)", color:"rgba(255,255,255,.6)", marginBottom:36, maxWidth:480, margin:"0 auto 36px" }}>
            Visit our showroom or WhatsApp us today. Custom furniture, modern designs, luxury quality — all in Faisalabad.
          </p>
          <div className="sr td3" style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
            <a href={CALL} className="btn btn-g" style={{ gap:7, padding:"15px 32px", fontSize:15 }}><Phone size={17} strokeWidth={2.5} />{PHONE_D}</a>
            <a href={WA} target="_blank" rel="noreferrer" className="btn btn-wa" style={{ gap:7, padding:"15px 32px", fontSize:15 }}><MessageCircle size={17} />WhatsApp Now</a>
          </div>
        </div>
      </section>
    </>
  );
}

/* ─── ABOUT PAGE ─────────────────────────────── */
function AboutPage() {
  return (
    <>
      <div className="page-hero">
        <img src={IMG.interior1} alt="About furniture store" />
        <div className="page-hero-ov" />
        <div className="wrap">
          <div className="page-hero-inner">
            <div className="au tag tag-dark">Our Story</div>
            <h1 className="au d1 serif" style={{ fontSize:"clamp(32px,5vw,58px)", fontWeight:700, color:"#fff", marginTop:16, lineHeight:1.1 }}>
              About Furniture Store<br /><span style={{ color:"var(--gb)" }}>By Sheheryar</span>
            </h1>
            <p className="au d2" style={{ fontSize:16, color:"rgba(255,255,255,.6)", marginTop:14 }}>Faisalabad's trusted premium furniture destination</p>
          </div>
        </div>
      </div>

      <section className="sec">
        <div className="wrap">
          <div className="about-layout">
            <div>
              <div className="sr tag"><Building2 size={11} />Who We Are</div>
              <h2 className="sr td1 serif" style={{ fontSize:"clamp(24px,3.5vw,40px)", fontWeight:700, marginTop:14, color:"var(--bd2)", lineHeight:1.18 }}>
                Crafting Beautiful Homes<br />in Faisalabad Since Years
              </h2>
              <div className="divgl divg sr td2" style={{ marginBottom:22 }} />
              {["Furniture Store By Sheheryar helps Faisalabad families create beautiful, comfortable, and stylish homes with premium furniture, modern designs, and customized interior solutions.",
                "Located at D Ground, Hurrian Wala Chok, People's Colony No. 1 — our showroom is the go-to destination for homeowners and families seeking the finest furniture in Faisalabad.",
                "From modern sofas and luxury dining sets to complete home setups, we offer premium craftsmanship, custom design options, and professional delivery across Faisalabad."
              ].map((p,i) => (
                <p key={i} className={`sr td${i+2}`} style={{ fontSize:15, color:"var(--txm)", lineHeight:1.8, marginBottom:14 }}>{p}</p>
              ))}
              <div className="sr td4" style={{ display:"flex", gap:10, flexWrap:"wrap", marginTop:20 }}>
                <a href={CALL} className="btn btn-g" style={{ gap:7 }}><Phone size={15} strokeWidth={2.5} />Call for Consultation</a>
                <a href={WA} target="_blank" rel="noreferrer" className="btn btn-wa" style={{ gap:7 }}><MapPin size={15} />Visit Showroom</a>
              </div>
            </div>
            <div>
              <div className="stat-g2">
                {[["59+","Happy Customers"],["4.8","Google Rating"],["8+","Furniture Categories"],["100%","Custom Orders"]].map(([v,l],i) => (
                  <div key={l} className={`stat-card sr td${i+1}`}>
                    <div className="serif" style={{ fontSize:38, fontWeight:700, color:"var(--g)", marginBottom:6 }}>
                      <AnimNum target={parseFloat(v)} suffix={v.replace(/[\d.]/g,"")} />
                    </div>
                    <div style={{ fontSize:13, color:"var(--txm)", fontWeight:600 }}>{l}</div>
                  </div>
                ))}
              </div>
              <div className="sr td3" style={{ borderRadius:20, overflow:"hidden", position:"relative", height:200, marginTop:14 }}>
                <img src={IMG.sofa1} alt="Premium sofa Faisalabad" loading="lazy" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
                <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top,rgba(26,12,3,.75),transparent)" }} />
                <div style={{ position:"absolute", bottom:16, left:16 }}>
                  <div className="serif" style={{ color:"#fff", fontSize:16, fontWeight:700 }}>Premium Quality Furniture</div>
                  <div style={{ color:"rgba(255,255,255,.65)", fontSize:12 }}>Made for Faisalabad Homes</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec-sm" style={{ background:"var(--beige)" }}>
        <div className="wrap">
          <h3 className="sr serif" style={{ fontSize:28, fontWeight:700, textAlign:"center", color:"var(--bd2)", marginBottom:40 }}>Our Quality Standards</h3>
          <div style={{ maxWidth:600, margin:"0 auto" }}>
            {[["Premium Material Quality",98],["Modern Design Standards",96],["Customer Satisfaction",99],["On-Time Delivery",95],["Custom Order Accuracy",97]].map(([l,p]) => (
              <div key={l} className="sr"><ProgBar label={l} pct={p} /></div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ─── PRODUCTS PAGE ──────────────────────────── */
function ProductsPage() {
  return (
    <>
      <div className="page-hero">
        <img src={IMG.drawing1} alt="Furniture categories" />
        <div className="page-hero-ov" />
        <div className="wrap">
          <div className="page-hero-inner">
            <div className="au tag tag-dark">Our Furniture</div>
            <h1 className="au d1 serif" style={{ fontSize:"clamp(30px,5vw,56px)", fontWeight:700, color:"#fff", marginTop:16, lineHeight:1.1 }}>
              Premium Furniture<br /><span style={{ color:"var(--gb)" }}>Categories</span>
            </h1>
            <p className="au d2" style={{ fontSize:16, color:"rgba(255,255,255,.6)", marginTop:14 }}>Modern &amp; luxury furniture for every room in Faisalabad</p>
          </div>
        </div>
      </div>

      <section className="sec">
        <div className="wrap">
          <div className="g2" style={{ gap:20 }}>
            {PROD_CATS.map(({ Icon, img, name, features }, i) => (
              <div key={name} className={`card sr td${(i%2)+1} prod-card`}>
                <div className="prod-card-img">
                  <img src={img} alt={`${name} Faisalabad`} loading="lazy"
                    style={{ width:"100%", height:"100%", objectFit:"cover", transition:"transform .6s" }} />
                  <div style={{ position:"absolute", inset:0, background:"rgba(26,12,3,.4)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <Icon size={40} color="rgba(255,255,255,.8)" strokeWidth={1.5} />
                  </div>
                </div>
                <div className="prod-card-body">
                  <h3 style={{ fontSize:17, fontWeight:700, color:"var(--bd2)", marginBottom:12 }}>{name}</h3>
                  <ul style={{ listStyle:"none", marginBottom:16 }}>
                    {features.map(f => (
                      <li key={f} style={{ fontSize:13, color:"var(--txm)", marginBottom:5, display:"flex", alignItems:"flex-start", gap:7 }}>
                        <Check size={13} color="var(--g)" strokeWidth={2.5} style={{ marginTop:2, flexShrink:0 }} />{f}
                      </li>
                    ))}
                  </ul>
                  <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                    <a href={WA} target="_blank" rel="noreferrer" className="btn btn-g btn-xs" style={{ gap:5 }}><MessageCircle size={12} />Ask Price</a>
                    <a href={WA} target="_blank" rel="noreferrer" className="btn btn-o btn-xs" style={{ gap:5 }}><Settings size={12} />Customize</a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="sr" style={{ marginTop:56 }}>
            <div style={{ background:"linear-gradient(135deg,var(--bxl),var(--bd2))", borderRadius:24, padding:"clamp(28px,4vw,48px)", textAlign:"center", color:"#fff" }}>
              <div style={{ width:64, height:64, background:"rgba(201,168,76,.18)", borderRadius:18, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 20px" }}>
                <Wand2 size={30} color="var(--gb)" />
              </div>
              <h3 className="serif" style={{ fontSize:"clamp(20px,3vw,26px)", fontWeight:700, marginBottom:10 }}>Can't Find What You Need?</h3>
              <p style={{ fontSize:15, opacity:.68, marginBottom:28, maxWidth:420, margin:"0 auto 28px" }}>We specialize in custom furniture orders. Share your design idea and we'll build it for you!</p>
              <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
                <a href={WA} target="_blank" rel="noreferrer" className="btn btn-g" style={{ gap:7 }}><MessageCircle size={16} />WhatsApp Your Design</a>
                <a href={CALL} className="btn btn-o" style={{ gap:7 }}><Phone size={15} strokeWidth={2.5} />Call for Consultation</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ─── GALLERY PAGE ───────────────────────────── */
const GAL_TABS = [["all","All"],["sofas","Sofas"],["dining","Dining"],["bedroom","Bedroom"],["drawing","Drawing Room"],["tables","Tables"],["chairs","Chairs"],["interior","Interiors"]];

function GalleryPage() {
  const [filter, setFilter] = useState("all");
  const visible = filter === "all" ? GAL_DATA : GAL_DATA.filter(g => g.cat === filter);
  return (
    <>
      <div className="page-hero">
        <img src={IMG.bedroom3} alt="Gallery" />
        <div className="page-hero-ov" />
        <div className="wrap">
          <div className="page-hero-inner">
            <div className="au tag tag-dark"><Eye size={11} />Gallery</div>
            <h1 className="au d1 serif" style={{ fontSize:"clamp(30px,5vw,56px)", fontWeight:700, color:"#fff", marginTop:16, lineHeight:1.1 }}>
              Our Work &amp;<br /><span style={{ color:"var(--gb)" }}>Recent Deliveries</span>
            </h1>
          </div>
        </div>
      </div>

      <section className="sec">
        <div className="wrap">
          <div className="ftab-row">
            {GAL_TABS.map(([v,l]) => (
              <button key={v} className={`ftab${filter===v?" on":""}`} onClick={() => setFilter(v)}>{l}</button>
            ))}
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:16 }}>
            {visible.map(({ img, Icon, label }, i) => (
              <div key={`${label}-${i}`} className="gal-item">
                <img src={img} alt={`${label} Faisalabad`} loading="lazy" />
                <div className="gal-ov">
                  <Eye size={26} color="#fff" strokeWidth={1.5} />
                  <div style={{ color:"#fff", fontWeight:700, fontSize:14, textAlign:"center" }}>{label}</div>
                  <a href={WA} target="_blank" rel="noreferrer" className="btn btn-g btn-xs" style={{ gap:5 }}><MessageCircle size={12} />Get Similar</a>
                </div>
              </div>
            ))}
          </div>
          <div className="sr" style={{ textAlign:"center", marginTop:48 }}>
            <p style={{ fontSize:15, color:"var(--txm)", marginBottom:18 }}>Follow us on Instagram for daily furniture updates and new arrivals</p>
            <div style={{ display:"flex", gap:10, justifyContent:"center", flexWrap:"wrap" }}>
              <a href={INSTA} target="_blank" rel="noreferrer" className="btn btn-d" style={{ gap:7 }}><Instagram size={16} />@sheheryarshome</a>
              <a href={WA} target="_blank" rel="noreferrer" className="btn btn-wa" style={{ gap:7 }}><MessageCircle size={16} />WhatsApp for Similar</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ─── REVIEWS PAGE ───────────────────────────── */
function ReviewsPage() {
  return (
    <>
      <div className="page-hero">
        <img src={IMG.sofa2} alt="Customer reviews" />
        <div className="page-hero-ov" />
        <div className="wrap">
          <div className="page-hero-inner">
            <div className="au tag tag-dark"><Star size={11} fill="var(--gb)" color="var(--gb)" />Customer Reviews</div>
            <h1 className="au d1 serif" style={{ fontSize:"clamp(28px,5vw,54px)", fontWeight:700, color:"#fff", marginTop:16, lineHeight:1.1 }}>
              What Our Customers<br /><span style={{ color:"var(--gb)" }}>Say About Us</span>
            </h1>
          </div>
        </div>
      </div>

      <section className="sec-sm" style={{ background:"var(--beige)" }}>
        <div className="wrap">
          <div className="g3" style={{ gap:20 }}>
            {[["4.8","Average Rating",<StarRow n={4.8} sz={20} />],
              ["59+","Google Reviews",<div style={{ fontSize:13, color:"var(--txl)" }}>Verified Local Customers</div>],
              ["100%","Satisfaction",<div style={{ fontSize:13, color:"var(--txl)" }}>Based on customer feedback</div>]
            ].map(([v,l,sub],i) => (
              <div key={l} className={`stat-card sr td${i+1}`} style={{ textAlign:"center" }}>
                <div className="serif" style={{ fontSize:52, fontWeight:700, color:"var(--g)", lineHeight:1 }}><AnimNum target={parseFloat(v)} suffix={v.replace(/[\d.]/g,"")} /></div>
                <div style={{ marginTop:8 }}>{sub}</div>
                <div style={{ fontWeight:700, color:"var(--bd2)", fontSize:14, marginTop:6 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="g3" style={{ gap:20 }}>
            {REVIEWS.map((r,i) => (
              <div key={r.name} className={`rev-card sr td${(i%3)+1}`}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:11 }}>
                    <div style={{ width:48, height:48, borderRadius:"50%", background:"linear-gradient(135deg,var(--g),var(--gb))", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, fontWeight:700, color:"var(--bxl)", flexShrink:0 }}>{r.name[0]}</div>
                    <div>
                      <div style={{ fontWeight:700, fontSize:15, color:"var(--bd2)" }}>{r.name}</div>
                      <div style={{ display:"flex", alignItems:"center", gap:4, fontSize:12, color:"var(--txl)" }}><MapPin size={11} />{r.area}</div>
                    </div>
                  </div>
                  <div style={{ fontSize:10, fontWeight:700, color:"var(--g)", letterSpacing:.5 }}>GOOGLE</div>
                </div>
                <StarRow n={r.r} sz={15} />
                <p style={{ fontSize:13, color:"var(--txm)", lineHeight:1.76, marginTop:14, marginBottom:12 }}>"{r.text}"</p>
                <div style={{ display:"flex", alignItems:"center", gap:5, fontSize:11, color:"#16a34a", fontWeight:700 }}><Check size={12} strokeWidth={2.5} />Verified Purchase</div>
              </div>
            ))}
          </div>
          <div className="sr" style={{ marginTop:56 }}>
            <div style={{ background:"linear-gradient(135deg,var(--bxl),var(--bd2))", borderRadius:24, padding:"clamp(28px,4vw,48px)", textAlign:"center", color:"#fff" }}>
              <div style={{ width:64, height:64, background:"rgba(201,168,76,.18)", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 20px" }}>
                <Star size={28} color="var(--gb)" fill="var(--gb)" />
              </div>
              <h3 className="serif" style={{ fontSize:"clamp(20px,3vw,26px)", fontWeight:700, marginBottom:10 }}>Share Your Experience</h3>
              <p style={{ fontSize:14, opacity:.65, marginBottom:28, maxWidth:380, margin:"0 auto 28px" }}>Happy with your furniture? Leave us a Google review and help other Faisalabad families find us!</p>
              <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
                <a href={CALL} className="btn btn-g" style={{ gap:7 }}><Phone size={15} strokeWidth={2.5} />Contact Us</a>
                <a href={WA} target="_blank" rel="noreferrer" className="btn btn-wa" style={{ gap:7 }}><MessageCircle size={15} />WhatsApp</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ─── CONTACT PAGE ───────────────────────────── */
function ContactPage() {
  const [sub, setSub] = useState(false);
  const [d, setD] = useState({ name:"",phone:"",wphone:"",product:"",msg:"" });
  const oc = (k,v) => setD(p=>({...p,[k]:v}));
  return (
    <>
      <div className="page-hero">
        <img src={IMG.interior2} alt="Contact furniture store" />
        <div className="page-hero-ov" />
        <div className="wrap">
          <div className="page-hero-inner">
            <div className="au tag tag-dark">Contact Us</div>
            <h1 className="au d1 serif" style={{ fontSize:"clamp(28px,5vw,54px)", fontWeight:700, color:"#fff", marginTop:16, lineHeight:1.1 }}>
              Get in Touch<br /><span style={{ color:"var(--gb)" }}>We're Here to Help</span>
            </h1>
          </div>
        </div>
      </div>

      <section className="sec">
        <div className="wrap">
          <div className="contact-layout">
            <div>
              <h2 className="sr serif" style={{ fontSize:26, fontWeight:700, color:"var(--bd2)", marginBottom:28 }}>Contact Information</h2>
              {[[Phone,"Primary Phone",PHONE_D,CALL],[Phone,"Secondary Phone",PHONE2_D,`tel:${PHONE2_D.replace(/ /g,"")}`],[MessageCircle,"WhatsApp",PHONE_D,WA],[MapPin,"Showroom Address",ADDR,MAPS],[Instagram,"Instagram","@sheheryarshome",INSTA],[Clock,"Business Hours","Open Daily — Please Call to Confirm",null]].map(([Icon,title,val,href],i) => (
                <div key={title} className={`sr td${Math.min(i+1,4)}`} style={{ display:"flex", gap:16, marginBottom:20, alignItems:"flex-start" }}>
                  <div style={{ width:46, height:46, borderRadius:13, background:"var(--gp)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, color:"var(--g)" }}><Icon size={19} /></div>
                  <div>
                    <div style={{ fontSize:11, fontWeight:700, color:"var(--txl)", letterSpacing:1.5, textTransform:"uppercase", marginBottom:4 }}>{title}</div>
                    {href
                      ? <a href={href} target={href.startsWith("http")?"_blank":undefined} rel="noreferrer" style={{ fontSize:14, fontWeight:600, color:"var(--bd2)" }}>{val}</a>
                      : <span style={{ fontSize:14, fontWeight:600, color:"var(--bd2)" }}>{val}</span>}
                  </div>
                </div>
              ))}
              <div className="sr td4" style={{ display:"flex", gap:10, flexWrap:"wrap", marginTop:20 }}>
                <a href={CALL} className="btn btn-g btn-sm" style={{ gap:6 }}><Phone size={14} strokeWidth={2.5} />Call Now</a>
                <a href={WA} target="_blank" rel="noreferrer" className="btn btn-wa btn-sm" style={{ gap:6 }}><MessageCircle size={14} />WhatsApp</a>
                <a href={MAPS} target="_blank" rel="noreferrer" className="btn btn-o btn-sm" style={{ gap:6 }}><MapPin size={14} />Directions</a>
              </div>
              <div className="sr td4" style={{ marginTop:24, borderRadius:20, overflow:"hidden", position:"relative", height:200 }}>
                <img src={IMG.dining1} alt="Showroom Faisalabad" loading="lazy" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
                <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top,rgba(26,12,3,.8),transparent)" }} />
                <div style={{ position:"absolute", bottom:16, left:16 }}>
                  <div className="serif" style={{ color:"#fff", fontSize:15, fontWeight:700 }}>Visit Our Showroom</div>
                  <div style={{ color:"rgba(255,255,255,.65)", fontSize:12 }}>D Ground, People's Colony, Faisalabad</div>
                </div>
              </div>
            </div>

            <div className="sr td1">
              <div className="form-box">
                {sub ? (
                  <div style={{ textAlign:"center", padding:"44px 20px" }}>
                    <div style={{ width:72, height:72, background:"linear-gradient(135deg,#dcfce7,#bbf7d0)", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 20px" }}>
                      <Check size={32} color="#16a34a" strokeWidth={2.5} />
                    </div>
                    <h3 className="serif" style={{ fontSize:22, fontWeight:700, color:"var(--bd2)", marginBottom:10 }}>Inquiry Submitted!</h3>
                    <p style={{ fontSize:14, color:"var(--txm)", lineHeight:1.72, marginBottom:24 }}>Thank you! We'll contact you within 24 hours. For faster response, WhatsApp us now.</p>
                    <a href={WA} target="_blank" rel="noreferrer" className="btn btn-wa btn-full" style={{ gap:7 }}><MessageCircle size={16} />WhatsApp Now</a>
                  </div>
                ) : (
                  <form onSubmit={e => { e.preventDefault(); setSub(true); }}>
                    <h3 className="serif" style={{ fontSize:22, fontWeight:700, color:"var(--bd2)", marginBottom:22 }}>Submit an Inquiry</h3>
                    <div style={{ marginBottom:14 }}>
                      <label className="f-label">Full Name *</label>
                      <input className="f-field" placeholder="Your full name" value={d.name} onChange={e=>oc("name",e.target.value)} required />
                    </div>
                    <div className="form-row">
                      <div><label className="f-label">Phone *</label><input className="f-field" placeholder="0300 0000000" value={d.phone} onChange={e=>oc("phone",e.target.value)} required /></div>
                      <div><label className="f-label">WhatsApp</label><input className="f-field" placeholder="0300 0000000" value={d.wphone} onChange={e=>oc("wphone",e.target.value)} /></div>
                    </div>
                    <div style={{ marginBottom:14 }}>
                      <label className="f-label">Product Interested In</label>
                      <select className="f-field" value={d.product} onChange={e=>oc("product",e.target.value)}>
                        <option value="">Select product type</option>
                        {["Sofa Sets","Drawing Room","Dining Sets","Bedroom","Tables","Chairs","Curtains","Custom Interior","Other"].map(o=><option key={o}>{o}</option>)}
                      </select>
                    </div>
                    <div style={{ marginBottom:20 }}>
                      <label className="f-label">Your Message</label>
                      <textarea className="f-field" rows={4} placeholder="Requirements, budget, room size, preferred style..." value={d.msg} onChange={e=>oc("msg",e.target.value)} style={{ resize:"vertical" }} />
                    </div>
                    <button type="submit" className="btn btn-g btn-full" style={{ gap:8, padding:"14px", fontSize:15 }}><Send size={16} />Submit Inquiry</button>
                    <p style={{ textAlign:"center", fontSize:12, color:"var(--txl)", marginTop:12 }}>Or call/WhatsApp: <a href={CALL} style={{ color:"var(--g)", fontWeight:600 }}>{PHONE_D}</a></p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ─── APP ROOT ───────────────────────────────── */
export default function FurnitureStore() {
  const [page, setPage] = useState("home");
  const go = (id) => { setPage(id); setTimeout(() => window.scrollTo({ top:0, behavior:"smooth" }), 10); };
  useScrollReveal(page);
  const renderPage = () => {
    switch(page) {
      case "home":     return <HomePage go={go} />;
      case "about":    return <AboutPage />;
      case "products": return <ProductsPage />;
      case "gallery":  return <GalleryPage />;
      case "reviews":  return <ReviewsPage />;
      case "contact":  return <ContactPage />;
      default:         return <HomePage go={go} />;
    }
  };
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Nav page={page} go={go} />
      <main className="page-in" key={page}>{renderPage()}</main>
      <Footer go={go} />
      <FloatBtns />
      <MobBar />
    </>
  );
}
