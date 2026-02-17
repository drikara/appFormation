import { Link } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";

export default function Header() {
      const { user, logout } = useAuth();
      const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
      {/* le titre de la Planning des Formations doit changer en fonctions de l'option ou je suis nous avons planning formation et resultat de quiz*/}
      const currentPath = window.location.pathname;
        const title = currentPath === "/quiz" ? "Résultats de Quiz" : "Planning des Formations";

    return(
        <div>
                {/* Header avec Logo */}
                  <header className="bg-white shadow-sm border-b">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <div className="flex justify-between items-center h-16">
                        <div className="flex items-center">
                          {/* Logo Orange */}
                          <div className="flex items-center space-x-3">
                            <Link to="/">
                              <img
                                src="/images/orange-logo.png"
                                alt="Orange CI"
                                className="h-8 w-auto"
                                
                                onError={(e) => {
                                  e.currentTarget.style.display = "none";
                                }}
                              />
            
                            </Link>
                            <div className="h-6 w-px bg-gray-300"></div>
                            <h1 className="text-xl font-bold text-orange-600">
                                {title}
                            </h1>
                          </div>
                        </div>
            
                        {/* Navigation desktop - cachée sur mobile */}
                        <div className="hidden sm:flex items-center space-x-4">
                          <nav className="flex space-x-4">
                            <a
                              href="/"
                              className=" px-3 py-2 rounded-md text-sm font-medium"
                            >
                              Planning
                            </a>
                            <a href="/quiz" className="text-gray-700 hover:text-orange-600 px-3 py-2 rounded-md text-sm font-medium">
                              Quiz
                            </a>
                            
                            <a
                              href="/admin"
                              className="text-gray-700 hover:text-orange-600 px-3 py-2 rounded-md text-sm font-medium"
                            >
                              Administration
                            </a>
                          </nav>
            
                          {/* Section utilisateur et déconnexion */}
                          <div className="flex items-center space-x-4">
                            <span className="text-sm text-gray-600">
                              Connecté  <strong>{user?.username}</strong>
                            </span>
                            <button
                              onClick={logout}
                              className="text-gray-700 hover:text-orange-600 px-3 py-2 rounded-md text-sm font-medium border border-gray-300 hover:border-orange-300 transition-colors"
                            >
                              Déconnexion
                            </button>
                          </div>
                        </div>
            
                        {/* Menu hamburger - visible seulement sur mobile */}
                        <div className="sm:hidden flex items-center">
                          <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="text-gray-700 p-2 rounded-md hover:bg-gray-100 text-2xl"
                          >
                            ☰
                          </button>
                        </div>
                      </div>
            
                      {/* Menu mobile déroulant */}
                      {isMobileMenuOpen && (
                        <div className="sm:hidden border-t border-gray-200 py-4 space-y-2 bg-white">
                          <a
                            href="/"
                            className="block px-3 py-3 bg-orange-50 text-orange-700 rounded-md font-medium text-base"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            📅 Planning
                          </a>
                          <a
                            href="/admin"
                            className="block px-3 py-3 text-gray-700 hover:bg-orange-50 rounded-md text-base"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            ⚙️ Administration
                          </a>
                          <div className="border-t border-gray-200 pt-3">
                            <div className="px-3 py-2 text-sm text-gray-600">
                              👤 Connecté  <strong>{user?.username}</strong>
                            </div>
                            <button
                              onClick={() => {
                                logout();
                                setIsMobileMenuOpen(false);
                              }}
                              className="w-full text-left px-3 py-3 text-gray-700 hover:bg-orange-50 rounded-md text-base"
                            >
                              🚪 Déconnexion
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </header> 
        </div>
    )
}

