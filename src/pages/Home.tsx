import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { business } from '../data/BusinessData'

export default function Home() {
  const sectionRefs = useRef<HTMLElement[]>([])
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if(e.isIntersecting) { e.target.classList.add('opacity-100','translate-y-0'); e.target.classList.remove('opacity-0','translate-y-8') }})
    }, { threshold: 0.1 })
    sectionRefs.current.forEach(r => { if(r) obs.observe(r) })
    return () => obs.disconnect()
  }, [])
  const addRef = (el: HTMLElement | null) => { if(el && !sectionRefs.current.includes(el)) sectionRefs.current.push(el) }

  return (
    <div className="pt-16 pb-20 md:pb-0">
      {/* Hero */}
      <section className="relative h-[92vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0" style={{backgroundImage:`url(${business.heroImage})`,backgroundSize:'cover',backgroundPosition:'center',transform:'scale(1.05)',transition:'transform 8s ease-out'}} />
        <div className="absolute inset-0 bg-dark/65" />
        <div className="relative z-10 text-center text-white px-4 max-w-3xl mx-auto">
          <p className="font-inter text-brand text-sm tracking-[0.3em] uppercase mb-4">{business.neighborhood} · London, ON</p>
          <h1 className="font-oswald text-5xl md:text-7xl font-bold leading-tight uppercase tracking-wide mb-6">{business.tagline}</h1>
          <p className="font-inter text-lg text-white/80 mb-8 max-w-xl mx-auto">{business.subTagline}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={business.phoneLink} className="bg-brand text-dark font-oswald font-bold px-8 py-4 text-lg tracking-widest hover:bg-brand-dark transition-colors uppercase">📞 Book Appointment</a>
            <Link to="/services" className="border-2 border-white text-white font-oswald font-semibold px-8 py-4 text-lg tracking-widest hover:bg-white hover:text-dark transition-colors uppercase">View Services</Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-brand-light py-8">
        <div className="max-w-4xl mx-auto px-4 grid grid-cols-3 gap-4 text-center">
          {business.stats.map(s => (
            <div key={s.label}>
              <div className="font-oswald text-3xl font-bold text-brand-dark">{s.value}</div>
              <div className="font-inter text-sm text-dark/70 uppercase tracking-wider mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Booking CTA */}
      <section className="bg-dark py-12 text-center" ref={addRef} style={{opacity:0,transform:'translateY(2rem)',transition:'all 0.7s ease'}}>
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-oswald text-3xl text-white uppercase tracking-widest mb-3">Ready to Book Your Appointment?</h2>
          <p className="font-inter text-white/70 mb-6">Call or text Danielle directly to check availability and book your lash or brow session.</p>
          <a href={business.phoneLink} className="inline-block bg-brand text-dark font-oswald font-bold px-10 py-4 text-xl tracking-widest hover:bg-brand-dark transition-colors uppercase">📞 (519) 859-7170</a>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-4 max-w-6xl mx-auto">
        <div ref={addRef} style={{opacity:0,transform:'translateY(2rem)',transition:'all 0.7s ease'}} className="text-center mb-12">
          <h2 className="font-oswald text-4xl uppercase tracking-widest mb-3">Our Services</h2>
          <p className="font-inter text-dark/60">Every set is custom-mapped to your eye shape and lifestyle.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {business.services.map((svc, i) => (
            <Link key={i} to={`/services/${svc.slug}`} className="group block bg-white shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
              <div className="overflow-hidden h-52">
                <img src={svc.image} alt={svc.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <h3 className="font-oswald text-xl uppercase tracking-wider mb-2 group-hover:text-brand transition-colors">{svc.name}</h3>
                <p className="font-inter text-sm text-dark/60 mb-3">{svc.desc}</p>
                {svc.needsBooking && <span className="inline-block text-xs font-oswald tracking-wider bg-brand-light text-brand-dark px-3 py-1">BOOK APPOINTMENT</span>}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-brand-light py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-oswald text-4xl uppercase tracking-widest text-center mb-10" ref={addRef} style={{opacity:0,transform:'translateY(2rem)',transition:'all 0.7s ease'}}>What Clients Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {business.reviews.map((r, i) => (
              <div key={i} className="bg-white p-6 shadow-sm">
                <div className="text-brand text-lg mb-2">{'★'.repeat(r.stars)}</div>
                <p className="font-inter text-sm text-dark/70 italic mb-4">"{r.text}"</p>
                <p className="font-oswald text-sm uppercase tracking-widest text-brand-dark">— {r.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 px-4 text-center">
        <div ref={addRef} style={{opacity:0,transform:'translateY(2rem)',transition:'all 0.7s ease'}} className="max-w-xl mx-auto">
          <h2 className="font-oswald text-4xl uppercase tracking-widest mb-4">Get in Touch</h2>
          <p className="font-inter text-dark/60 mb-2">{business.address}</p>
          <p className="font-inter text-dark/60 mb-6">Call or text to book your next session</p>
          <a href={business.phoneLink} className="inline-flex items-center gap-2 bg-dark text-white font-oswald font-semibold px-8 py-4 text-lg tracking-widest hover:bg-brand hover:text-dark transition-colors uppercase">
            📞 {business.phone}
          </a>
          <div className="mt-6">
            <a href={business.instagram} target="_blank" rel="noopener noreferrer" className="font-inter text-sm text-brand-dark hover:underline">Follow @lash.ella.london on Instagram</a>
          </div>
        </div>
      </section>
    </div>
  )
}
