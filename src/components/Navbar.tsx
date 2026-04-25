import { Link } from 'react-router-dom'
export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-dark/95 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="font-oswald text-2xl text-brand tracking-widest uppercase">Lash Ella</Link>
        <a href="tel:+15198597170" className="bg-brand text-dark font-oswald font-semibold px-4 py-2 text-sm tracking-wider hover:bg-brand-dark transition-colors">
          📞 Book Now
        </a>
      </div>
    </nav>
  )
}
