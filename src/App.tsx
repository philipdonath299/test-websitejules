import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import Info from './components/Info'
import { Leaf, Phone, Mail } from 'lucide-react'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Testimonials />
        <Info />
      </main>

      {/* Simple Footer */}
      <footer className="bg-neutral-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                  <Leaf className="text-white w-5 h-5" />
                </div>
                <span className="font-bold text-xl tracking-tight">T&D Sanchez</span>
              </div>
              <p className="text-neutral-400 text-lg max-w-sm mb-8">
                Din partner för professionell trädgårdsskötsel och trädfällning i Sverige. Kvalitet och säkerhet i varje snitt.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-6">Tjänster</h4>
              <ul className="space-y-4 text-neutral-400">
                <li><a href="#services" className="hover:text-green-500 transition-colors">Trädfällning</a></li>
                <li><a href="#services" className="hover:text-green-500 transition-colors">Beskärning</a></li>
                <li><a href="#services" className="hover:text-green-500 transition-colors">Häckklippning</a></li>
                <li><a href="#services" className="hover:text-green-500 transition-colors">Gräsklippning</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6">Kontakt</h4>
              <ul className="space-y-4 text-neutral-400">
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-green-500" />
                  <span>076-932 63 62</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={18} className="text-green-500" />
                  <span>info@tdsanchez.se</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-neutral-500">
            <p>© {new Date().getFullYear()} T&D Sanchez - Träd och trädgård. Alla rättigheter förbehållna.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors">Integritetspolicy</a>
              <a href="#" className="hover:text-white transition-colors">Villkor</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
