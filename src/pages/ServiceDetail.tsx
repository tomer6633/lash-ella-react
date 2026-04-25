import { useParams, Link } from 'react-router-dom'
import { business } from '../data/BusinessData'

export default function ServiceDetail() {
  const { slug } = useParams()
  const svc = business.services.find(s => s.slug === slug)
  if (!svc) return <div className="pt-32 text-center"><p>Service not found.</p><Link to="/" className="text-brand">← Back</Link></div>
  return (
    <div className="pt-16 pb-20 md:pb-0">
      <div className="relative h-64 md:h-96 overflow-hidden">
        <img src={svc.image} alt={svc.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-dark/60 flex items-end p-8">
          <div>
            <Link to="/" className="text-brand font-inter text-sm mb-2 block hover:underline">← Back to Home</Link>
            <h1 className="font-oswald text-4xl md:text-5xl text-white uppercase tracking-widest">{svc.name}</h1>
          </div>
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-4 py-12">
        <p className="font-inter text-lg text-dark/70 mb-8">{svc.desc}</p>
        {svc.needsBooking && (
          <div className="bg-brand-light border-l-4 border-brand p-6 mb-8">
            <h3 className="font-oswald text-xl uppercase tracking-wider mb-2">Book This Service</h3>
            <p className="font-inter text-sm text-dark/70 mb-4">Call or text Danielle to check availability and schedule your appointment.</p>
            <a href={business.phoneLink} className="inline-block bg-brand text-dark font-oswald font-bold px-8 py-3 tracking-widest hover:bg-brand-dark transition-colors uppercase">📞 {business.phone}</a>
          </div>
        )}
        <div className="mt-8 pt-8 border-t border-gray-100">
          <h3 className="font-oswald text-2xl uppercase tracking-widest mb-4">Other Services</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {business.services.filter(s => s.slug !== slug).slice(0,4).map(s => (
              <Link key={s.slug} to={`/services/${s.slug}`} className="flex gap-3 items-center group p-3 hover:bg-brand-light transition-colors">
                <img src={s.image} alt={s.name} className="w-14 h-14 object-cover" />
                <span className="font-oswald text-sm uppercase tracking-wider group-hover:text-brand transition-colors">{s.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
