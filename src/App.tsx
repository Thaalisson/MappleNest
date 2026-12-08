import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight, Check, ChevronDown, Clock3, HeartHandshake, House, Menu, Moon,
  Package, Phone, ShieldCheck, Sun, Truck, Users, X,
} from 'lucide-react';
import emailjs from '@emailjs/browser';

const services = [
  {
    icon: Truck,
    title: 'Standard Moving Services',
    description: 'Our professional team carefully handles your belongings and helps you move from your current location to your new home safely and efficiently.',
    bullets: ['Professional moving assistance', 'Loading and unloading', 'Transportation of your belongings', 'Careful handling of furniture and household items', 'A friendly, professional moving team'],
    action: 'Learn more / get a quote',
  },
  {
    icon: Package,
    title: 'Packing Services',
    description: 'Packing can take a lot of time. Our team can help prepare your belongings before moving day and get you organized for a smoother move.',
    note: 'Optional service. Pricing is customized to the size of the job and your needs.',
    action: 'Request a quote',
  },
  {
    icon: House,
    title: 'Unpacking Services',
    description: 'Settle in with a little extra help. We can assist with unpacking boxes and getting organized in your new home.',
    note: 'Optional service. Pricing is customized to the scope of work and your needs.',
    action: 'Request a quote',
  },
];

const reasons = [
  ['Reliable Service', 'We value your time and work to make your move smooth and organized.'],
  ['Careful Handling', 'Your belongings receive attention and care throughout the moving process.'],
  ['Flexible Services', 'Choose the moving services that fit your needs and budget.'],
  ['Personalized Quotes', 'Every move is different. We prepare quotes around your requirements.'],
  ['Local Moving Experts', 'Proudly serving London, Ontario and surrounding areas.'],
];

const faqs = [
  ['What types of moves do you offer?', 'We offer standard residential moving services, including house, apartment, and condo moves. Contact us to discuss your specific moving needs.'],
  ['Do you offer packing services?', 'Yes. Packing is available as an optional service for customers who need help preparing their belongings before moving day. Pricing is customized to the scope of work.'],
  ['Do you offer unpacking services?', 'Yes. We can also assist with unpacking after your move. Contact us for a personalized quote.'],
  ['Can I book moving services without packing or unpacking?', 'Absolutely. Our standard moving service can be booked on its own. Packing and unpacking are completely optional.'],
  ['Do you provide free quotes?', 'Yes. Share your moving details and we’ll provide a quote based on your requirements.'],
  ['What areas do you serve?', 'We proudly serve London, Ontario and surrounding areas. Contact us to confirm availability for your location.'],
];

function Navbar({ dark, toggleDark }: { dark: boolean; toggleDark: () => void }) {
  const [open, setOpen] = useState(false);
  const links = [['Home', '/'], ['Our Services', '/services'], ['About Us', '/about'], ['Contact', '/contact']];
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="/" aria-label="Maple Nest Moving home" className="shrink-0">
          <img src="/logo/Logo-Moving.jpg" alt="Maple Nest Moving" className="h-14 w-auto" />
        </a>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {links.map(([label, href]) => <a key={href} href={href} className="text-sm font-semibold text-slate-600 transition hover:text-red-600 dark:text-slate-300">{label}</a>)}
          <button type="button" onClick={toggleDark} aria-label="Toggle dark mode" className="rounded-full p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
          <a href="/contact" className="rounded-full bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-red-500/20 transition hover:bg-red-700">Get a Free Quote</a>
        </nav>
        <div className="flex items-center gap-2 md:hidden">
          <button type="button" onClick={toggleDark} aria-label="Toggle dark mode" className="rounded-full p-2 text-slate-600 dark:text-slate-300">{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
          <button type="button" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} className="rounded-lg p-2 text-slate-700 dark:text-slate-200">{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && <nav className="border-t border-slate-100 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-950 md:hidden" aria-label="Mobile navigation">
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 font-medium text-slate-700 hover:bg-red-50 dark:text-slate-200 dark:hover:bg-slate-800">{label}</a>)}
        <a href="/contact" onClick={() => setOpen(false)} className="mt-2 block rounded-xl bg-red-600 px-4 py-3 text-center font-bold text-white">Get a Free Quote</a>
      </nav>}
    </header>
  );
}

function Hero() {
  return <section id="home" className="scroll-mt-20 overflow-hidden bg-white pt-28 dark:bg-slate-950 lg:pt-32">
    <div className="mx-auto max-w-6xl px-4 pb-16 text-center sm:px-6 lg:px-8 lg:pb-20">
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
        <img src="/logo/Logo-Moving.jpg" alt="Maple Nest Moving" className="mx-auto mb-7 h-24 w-auto sm:h-28" />
        <span className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-bold text-red-700 dark:bg-red-950/40 dark:text-red-300"><MapleMark /> London, Ontario &amp; surrounding areas</span>
        <h1 className="mx-auto mt-5 max-w-5xl text-4xl font-black leading-tight tracking-tight text-slate-950 dark:text-white sm:text-5xl xl:text-6xl">Moving Made Simple.<br /><span className="text-red-600">Moving Made Stress-Free.</span></h1>
        <p className="mt-5 text-xl font-semibold text-slate-700 dark:text-slate-200">Professional Moving Services in London, Ontario and Surrounding Areas.</p>
        <p className="mx-auto mt-4 max-w-3xl leading-7 text-slate-600 dark:text-slate-400">Whether you’re moving to a new home, apartment, or office, Maple Nest Moving is here to make your move easier. We provide reliable, careful, and professional moving services tailored to your needs.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-7 py-4 font-bold text-white shadow-lg shadow-red-500/25 transition hover:bg-red-700">Get a Free Quote <ArrowRight size={18} /></a>
          <a href="/contact" className="inline-flex items-center justify-center rounded-full border-2 border-slate-200 px-7 py-4 font-bold text-slate-700 transition hover:border-red-200 hover:text-red-700 dark:border-slate-700 dark:text-slate-200">Contact Us</a>
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 28, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }} className="relative mt-12">
        <img src="/images/residential-move-hero.png" alt="Professional movers carefully carrying furniture into a home beside a moving truck" className="aspect-[16/8] w-full rounded-2xl object-cover shadow-2xl shadow-slate-900/15 sm:rounded-3xl" />
        <div className="absolute bottom-4 left-4 rounded-xl bg-white/95 p-3 text-left shadow-xl backdrop-blur sm:bottom-7 sm:left-7 sm:p-4 dark:bg-slate-900/95"><div className="flex items-center gap-3"><span className="rounded-xl bg-red-50 p-2.5 text-red-600 dark:bg-red-950/40"><ShieldCheck /></span><div><p className="font-bold text-slate-900 dark:text-white">A move handled with care</p><p className="text-xs text-slate-500 dark:text-slate-400 sm:text-sm">From loading to arrival</p></div></div></div>
      </motion.div>
      <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-medium text-slate-600 dark:text-slate-400"><span className="flex items-center gap-2"><Check className="text-red-600" size={17} /> Careful, professional movers</span><span className="flex items-center gap-2"><Check className="text-red-600" size={17} /> Free personalized quotes</span></div>
    </div>
  </section>;
}

function MapleMark() { return <span aria-hidden="true" className="text-base text-red-600">✦</span>; }

function Services() {
  const servicesPage = window.location.pathname.replace(/\/$/, '') === '/services';
  return <section id="services" className="scroll-mt-20 bg-slate-50 py-20 dark:bg-slate-900">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mx-auto mb-12 max-w-2xl text-center"><p className="text-sm font-extrabold uppercase tracking-[0.18em] text-red-600">Our Services</p>{servicesPage ? <h1 className="mt-3 text-3xl font-black text-slate-900 dark:text-white sm:text-4xl">Our Moving Services</h1> : <h2 className="mt-3 text-3xl font-black text-slate-900 dark:text-white sm:text-4xl">Our Moving Services</h2>}<p className="mt-4 leading-7 text-slate-600 dark:text-slate-400">At Maple Nest Moving, we make moving easier with dependable services designed to fit your needs. Whether you need help with a standard move or additional assistance with packing and unpacking, we’re here to help every step of the way.</p></div>
      <div className="grid gap-6 lg:grid-cols-3">
        {services.map(({ icon: Icon, title, description, bullets, note, action }, index) => <motion.article key={title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className={`flex flex-col rounded-3xl border p-7 shadow-sm ${index === 0 ? 'border-red-200 bg-white shadow-red-900/5 dark:border-red-900 dark:bg-slate-800' : 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800'}`}>
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-300"><Icon /></div>
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">{title}</h3><p className="mt-3 leading-6 text-slate-600 dark:text-slate-400">{description}</p>
          {bullets && <ul className="mt-5 space-y-2.5">{bullets.map((bullet) => <li key={bullet} className="flex gap-2 text-sm text-slate-600 dark:text-slate-300"><Check className="mt-0.5 shrink-0 text-red-600" size={16} />{bullet}</li>)}</ul>}
          {note && <p className="mt-5 rounded-xl bg-slate-50 p-3 text-sm font-medium text-slate-600 dark:bg-slate-700 dark:text-slate-300">{note}</p>}
          <a href="/contact" className="mt-auto inline-flex items-center gap-2 pt-7 font-bold text-red-600 hover:text-red-700">{action}<ArrowRight size={17} /></a>
        </motion.article>)}
      </div>
      <div className="mt-8 flex flex-col justify-between gap-5 rounded-3xl bg-slate-900 p-7 text-white sm:flex-row sm:items-center sm:p-9 dark:bg-slate-950"><div><p className="text-sm font-bold uppercase tracking-wider text-red-400">Additional Moving Assistance</p><p className="mt-2 max-w-3xl text-slate-200">Looking for a more personalized moving experience? Ask us about our additional moving and setup services. We’ll be happy to discuss your needs and provide a customized quote.</p></div><a href="/contact" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-3 font-bold hover:bg-red-700">Ask us about it <ArrowRight size={17} /></a></div>
    </div>
  </section>;
}

function WhyChooseUs() {
  return <section id="why-us" className="bg-slate-900 py-20 text-white dark:bg-slate-950"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"><div className="mx-auto max-w-2xl text-center"><p className="text-sm font-extrabold uppercase tracking-[0.18em] text-red-400">Moving with care. Service you can trust.</p><h2 className="mt-3 text-3xl font-black sm:text-4xl">Why Choose Maple Nest Moving?</h2><p className="mt-5 leading-7 text-slate-300">We understand that moving can be stressful. That’s why our goal is to provide a smooth, reliable, and professional experience from start to finish.</p></div><div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{reasons.map(([title, text], i) => {const Icon = [Clock3, HeartHandshake, Users, ShieldCheck, House][i]; return <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-5"><Icon className="text-red-400" size={24} /><h3 className="mt-4 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-300">{text}</p></div>;})}</div></div></section>;
}

function About() {
  return <section id="about" className="scroll-mt-20 bg-white py-20 dark:bg-slate-950"><div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-[0.8fr_1.2fr] md:items-center lg:px-8"><div className="rounded-3xl bg-red-50 p-8 dark:bg-slate-900 sm:p-10"><Users className="text-red-600" size={38} /><p className="mt-5 text-sm font-extrabold uppercase tracking-[0.18em] text-red-600">A local team you can count on</p><h2 className="mt-3 text-3xl font-black leading-tight text-slate-900 dark:text-white">A positive new beginning starts here.</h2></div><div><h1 className="text-3xl font-black text-slate-900 dark:text-white">About Maple Nest Moving</h1><div className="mt-5 space-y-4 leading-7 text-slate-600 dark:text-slate-400"><p>At Maple Nest Moving, we believe moving should be a positive new beginning, not a stressful experience.</p><p>We are committed to providing reliable, professional, and personalized moving services to individuals and families in London, Ontario and surrounding areas.</p><p>From standard residential moves to additional packing and unpacking assistance, our goal is to make every move as smooth and convenient as possible.</p><p>We take pride in treating every customer’s belongings with care and delivering a service they can feel confident about.</p></div></div></div></section>;
}

function QuoteForm() {
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const inputClass = 'mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-red-500 focus:ring-2 focus:ring-red-100 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:ring-red-950';
  const toggleService = (service: string) => setSelectedServices((current) => current.includes(service) ? current.filter((item) => item !== service) : [...current, service]);
  return <section id="contact" className="scroll-mt-20 bg-slate-50 py-20 dark:bg-slate-900"><div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-8"><div className="lg:pt-8"><p className="text-sm font-extrabold uppercase tracking-[0.18em] text-red-600">Let’s plan your move</p><h1 className="mt-3 text-3xl font-black text-slate-900 dark:text-white sm:text-4xl">Get Your Free Moving Quote</h1><p className="mt-5 text-lg font-semibold text-slate-700 dark:text-slate-200">Planning a move? We’d love to help!</p><p className="mt-3 leading-7 text-slate-600 dark:text-slate-400">Tell us a little about your move and the services you need. Our team will get back to you with a personalized quote.</p><div className="mt-8 space-y-4"><a href="tel:+12269776703" className="flex items-center gap-3 font-bold text-slate-800 dark:text-slate-200"><span className="rounded-xl bg-white p-3 text-red-600 shadow-sm dark:bg-slate-800"><Phone size={19} /></span>(226) 977-6703</a><a href="mailto:maplenestmovingsetup@gmail.com" className="flex items-center gap-3 font-bold text-slate-800 dark:text-slate-200"><span className="rounded-xl bg-white p-3 text-red-600 shadow-sm dark:bg-slate-800">@</span>maplenestmovingsetup@gmail.com</a></div></div>
    <div className="rounded-3xl bg-white p-6 shadow-xl shadow-slate-900/5 dark:bg-slate-800 sm:p-9">
      {submitted ? <div role="status" className="flex min-h-80 flex-col items-center justify-center text-center"><span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300"><Check size={30} /></span><h3 className="mt-5 text-2xl font-black text-slate-900 dark:text-white">Thanks for reaching out!</h3><p className="mt-3 max-w-md leading-7 text-slate-600 dark:text-slate-300">Thank you for contacting Maple Nest Moving! We’ve received your request and will be in touch soon to discuss your moving needs.</p></div> : <form className="grid gap-x-5 gap-y-4 sm:grid-cols-2" onSubmit={async (event) => {
        event.preventDefault(); setSending(true); setError(false);
        const data = new FormData(event.currentTarget);
        const value = (key: string) => String(data.get(key) || '');
        try {
          await emailjs.send('service_fvathhx', 'template_y6smoww', {
            client_name: value('fullName'), client_email: value('email'), client_phone: value('phone'),
            from_city: value('movingFrom'), to_city: value('movingTo'), move_date: value('movingDate'), home_type: value('moveType'),
            services: selectedServices.join(', '), additional_details: value('details'), name: value('fullName'), email: value('email'),
          }, 'YhsGCRCbDh6xdny3I');
          setSubmitted(true);
        } catch (sendError) { console.error('EmailJS error:', sendError); setError(true); }
        finally { setSending(false); }
      }}>
        <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Full Name *<input className={inputClass} name="fullName" autoComplete="name" placeholder="Your name" required /></label>
        <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Phone Number *<input className={inputClass} name="phone" type="tel" autoComplete="tel" placeholder="(226) 555-0123" required /></label>
        <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Email Address *<input className={inputClass} name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
        <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Preferred Moving Date<input className={inputClass} name="movingDate" type="date" /></label>
        <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Moving From (Address)<input className={inputClass} name="movingFrom" autoComplete="street-address" placeholder="Street, city, postal code" required /></label>
        <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Moving To (Address)<input className={inputClass} name="movingTo" placeholder="Street, city, postal code" required /></label>
        <label className="text-sm font-semibold text-slate-700 dark:text-slate-200 sm:col-span-2">Type of Move<select className={inputClass} name="moveType" defaultValue="" required><option value="" disabled>Select a move type</option><option>House</option><option>Apartment / Condo</option><option>Office / Commercial</option><option>Other</option></select></label>
        <fieldset className="sm:col-span-2"><legend className="text-sm font-semibold text-slate-700 dark:text-slate-200">Additional Services</legend><div className="mt-2 grid gap-2 sm:grid-cols-2">{['Standard Moving', 'Packing Services', 'Unpacking Services', 'Packing & Unpacking', 'Other / Special Requests'].map((service) => <label key={service} className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-700 dark:border-slate-700 dark:text-slate-200"><input type="checkbox" checked={selectedServices.includes(service)} onChange={() => toggleService(service)} className="accent-red-600" />{service}</label>)}</div></fieldset>
        <label className="text-sm font-semibold text-slate-700 dark:text-slate-200 sm:col-span-2">Additional Details (Optional)<textarea className={`${inputClass} min-h-28 resize-y`} name="details" placeholder="Tell us anything else that will help us prepare your quote." /></label>
        {error && <p role="alert" className="text-sm font-medium text-red-600 sm:col-span-2">We couldn’t send your request. Please try again or contact us by phone or email.</p>}
        <button className="inline-flex items-center justify-center gap-2 rounded-full bg-red-600 px-7 py-4 font-bold text-white shadow-lg shadow-red-500/20 transition hover:bg-red-700 disabled:opacity-60 sm:col-span-2" type="submit" disabled={sending}>{sending ? 'Sending request…' : <>Request My Free Quote <ArrowRight size={18} /></>}</button>
      </form>}
    </div>
  </div></section>;
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return <section id="faq" className="bg-white py-20 dark:bg-slate-950"><div className="mx-auto max-w-3xl px-4 sm:px-6"><div className="mb-10 text-center"><p className="text-sm font-extrabold uppercase tracking-[0.18em] text-red-600">Here to help</p><h2 className="mt-3 text-3xl font-black text-slate-900 dark:text-white sm:text-4xl">Frequently Asked Questions</h2></div><div className="space-y-3">{faqs.map(([question, answer], index) => <div key={question} className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800"><button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? null : index)} className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-bold text-slate-900 dark:text-white">{question}<ChevronDown className={`shrink-0 text-red-600 transition ${open === index ? 'rotate-180' : ''}`} size={19} /></button>{open === index && <p className="border-t border-slate-100 px-5 py-4 text-sm leading-7 text-slate-600 dark:border-slate-800 dark:text-slate-400">{answer}</p>}</div>)}</div></div></section>;
}

function FinalCTA() { return <section className="bg-red-600 py-16 text-white"><div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left"><div><h2 className="text-3xl font-black sm:text-4xl">Ready for Your Next Move?</h2><p className="mt-3 max-w-2xl text-red-50">Let Maple Nest Moving take the stress out of moving day. Get in touch today for a free, no-obligation quote.</p></div><a href="/contact" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-4 font-extrabold text-red-700 shadow-lg transition hover:bg-red-50">Get Your Free Quote Today <ArrowRight size={18} /></a></div></section>; }

function Footer() { return <footer className="bg-slate-950 py-10 text-slate-400"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8"><div><a href="/"><img src="/logo/Logo-Moving.jpg" alt="Maple Nest Moving" className="h-14 w-auto rounded bg-white" /></a><p className="mt-3 text-sm">Professional moving services in London, Ontario and surrounding areas.</p></div><div className="flex flex-wrap gap-x-6 gap-y-3 text-sm"><a href="/services" className="hover:text-white">Our Services</a><a href="/about" className="hover:text-white">About Us</a><a href="/contact" className="hover:text-white">Contact</a><a href="tel:+12269776703" className="hover:text-white">(226) 977-6703</a><a href="mailto:maplenestmovingsetup@gmail.com" className="hover:text-white">Email us</a></div><p className="text-xs">© {new Date().getFullYear()} Maple Nest Moving. All rights reserved.</p></div></footer>; }

export default function App() {
  const [dark, setDark] = useState(() => { try { return localStorage.getItem('maplenest-theme') === 'dark'; } catch { return false; } });
  const toggleDark = () => setDark((value) => !value);
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  const page = path === '/services' ? 'services' : path === '/about' ? 'about' : path === '/contact' ? 'contact' : 'home';
  const pageTitle = page === 'services' ? 'Our Moving Services | Maple Nest Moving' : page === 'about' ? 'About Maple Nest Moving' : page === 'contact' ? 'Get Your Free Moving Quote | Maple Nest Moving' : 'Maple Nest Moving | Professional Movers in London, ON';
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try { localStorage.setItem('maplenest-theme', dark ? 'dark' : 'light'); } catch { /* Storage may be disabled. */ }
    document.title = pageTitle;
    const descriptions: Record<string, string> = {
      home: 'Looking for reliable movers in London, Ontario? Maple Nest Moving offers professional residential moving services, with optional packing and unpacking assistance. Get your free quote today!',
      services: 'Explore standard moving, packing, and unpacking services in London, Ontario. Packing and unpacking are optional with customized pricing.',
      about: 'Learn about Maple Nest Moving, providing reliable and careful moving services to individuals and families in London, Ontario and surrounding areas.',
      contact: 'Request a free moving quote from Maple Nest Moving. Tell us about your move in London, Ontario and ask about optional packing or unpacking.',
    };
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = descriptions[page];
  }, [dark, page, pageTitle]);
  return <div className="min-h-screen selection:bg-red-100 selection:text-red-800"><Navbar dark={dark} toggleDark={toggleDark} /><main>
    {page === 'home' && <><Hero /><Services /><WhyChooseUs /><FAQ /><FinalCTA /></>}
    {page === 'services' && <><Services /><FinalCTA /></>}
    {page === 'about' && <><About /><FinalCTA /></>}
    {page === 'contact' && <QuoteForm />}
  </main><Footer /></div>;
}

