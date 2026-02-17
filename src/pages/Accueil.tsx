// Accueil.jsx
import { Link } from 'react-router-dom';

export default function Accueil() {
  const annee = new Date().getFullYear();
  
  const gridItems = [
    {
      title: "Planning Formation",
      description: "Gérez et organisez vos  de formation",
      to: "/planning",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      gradient: "from-orange-500 to-orange-600"
    },
    {
      title: "Traitement des resultats de quiz",
      description: "Gérez et traitez les résultats des quiz",
      to: "/quiz",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          
          <path d="M12 18V5"/><path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4"/><path d="M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5"/><path d="M17.997 5.125a4 4 0 0 1 2.526 5.77"/><path d="M18 18a4 4 0 0 0 2-7.464"/><path d="M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517"/><path d="M6 18a4 4 0 0 1-2-7.464"/><path d="M6.003 5.125a4 4 0 0 0-2.526 5.77"/>
        </svg>
      ),
      gradient: "from-orange-600 to-orange-700"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black relative overflow-hidden">
      {/* Effets de fond animés */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-orange-500/5 to-black/5 rounded-full blur-3xl"></div>
      </div>

      {/* Contenu principal */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-6">
        <div className="max-w-7xl w-full text-center space-y-16">
          
          {/* Logo et titre */}
          <div className="space-y-8">
            
            

            <div>
              <h1 className="text-6xl md:text-7xl font-black text-white mb-4 tracking-tight">
                Plateforme de Gestion
                <span className="block bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 bg-clip-text text-transparent mt-2">
                  Formation
                </span>
              </h1>
              <div className="w-24 h-1.5 bg-gradient-to-r from-orange-500 to-orange-600 mx-auto rounded-full mb-6"></div>
              <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light">
                Système complet de gestion des formations et évaluations 
              </p>
            </div>
          </div>

          {/* Grille des modules */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto px-4">
            {gridItems.map((item, index) => (
              <Link 
                key={index}
                to={item.to} 
                className="group relative overflow-hidden no-underline"
              >
                {/* Effet de brillance au survol */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                
                {/* Carte principale */}
                <div className="relative bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 group-hover:border-orange-500/50 transition-all duration-300 shadow-xl group-hover:shadow-2xl group-hover:shadow-orange-500/20 transform group-hover:-translate-y-2">
                  
                  {/* Badge numéro */}
                  <div className="absolute top-4 right-4 w-8 h-8 bg-orange-500/20 rounded-lg flex items-center justify-center">
                    <span className="text-orange-400 font-bold text-sm">{index + 1}</span>
                  </div>

                  {/* Icône */}
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${item.gradient} rounded-2xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <div className="text-white">
                      {item.icon}
                    </div>
                  </div>

                  {/* Contenu */}
                  <div className="space-y-3 text-left">
                    <h2 className="text-2xl md:text-3xl font-bold text-white group-hover:text-orange-400 transition-colors duration-300">
                      {item.title}
                    </h2>
                    <p className="text-gray-400 text-base leading-relaxed">
                      {item.description}
                    </p>
                    
                    {/* Bouton d'action */}
                    <div className="pt-4 flex items-center text-orange-500 font-semibold group-hover:text-orange-400 transition-colors">
                      <span>Accéder au module</span>
                      <svg 
                        className="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform duration-300" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </div>
                  </div>

                  {/* Ligne décorative */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-orange-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                </div>
              </Link>
            ))}
          </div>

          {/* Footer */}
          <div className="pt-12 mt-16 border-t border-gray-800/50">
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-gray-400">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                <span className="font-semibold text-orange-500">Orange Côte d'Ivoire</span>
              </div>
              <span className="hidden md:inline text-gray-600">•</span>
              <span className="text-sm">{annee} © Tous droits réservés</span>
            </div>
           
          </div>
        </div>
      </div>
    </div>
  );
}