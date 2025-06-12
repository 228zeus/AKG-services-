export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img src="/images/akg-logo.png" alt="AKG Services Logo" className="h-8 w-auto" />
            </div>
            <h3 className="text-lg font-bold mb-4">AKG Services</h3>
            <p className="text-gray-400">
              Solutions complètes pour vos besoins automobiles, logistiques et d'assurance.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Nos services</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Vente de voitures d'occasion</li>
              <li>Logistique de fret et transit</li>
              <li>Services d'assurance</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Contact</h3>
            <address className="text-gray-400 not-italic">
              Grand Contournement, Feu Rouge Adakpamé - Doganto
              <br />
              Lomé, Togo
              <br />
              <a href="tel:+22822545553" className="hover:text-white">
                +228 22 54 55 53
              </a>
              <br />
              <a href="mailto:martin18gagnon@gmail.com" className="hover:text-white">
                martin18gagnon@gmail.com
              </a>
            </address>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">&copy; {new Date().getFullYear()} AKG Services. Tous droits réservés.</p>
          <div className="mt-4 md:mt-0">
            <button className="text-sm text-gray-400 hover:text-white">FR</button>
            <span className="mx-2 text-gray-600">|</span>
            <button className="text-sm text-gray-400 hover:text-white">EN</button>
          </div>
        </div>
      </div>
    </footer>
  )
}
