"use client";
import { useState, useEffect } from 'react';
import { Menu, X, User, Brain, Briefcase, FolderOpen, FileText, BarChart3, Home, LogOut, Settings, LogIn, Globe, ChevronDown } from 'lucide-react';
import { useTranslation } from '@/context/TranslationContext';
import TranslatedText from '@/app/language/page';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
  const [userToken, setUserToken] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  
  const { currentLanguage, changeLanguage, availableLanguages } = useTranslation();

  // Check for userToken on component mount
  useEffect(() => {
    const token = localStorage.getItem('userToken');
    setUserToken(token);
  }, []);

  const navigationLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: Home },
    { href: '/dashboard/skills', label: 'Skills', icon: Brain },
    { href: '/dashboard/jobs', label: 'Jobs', icon: Briefcase },
    { href: '/dashboard/projects', label: 'Projects', icon: FolderOpen },
    { href: '/dashboard/ai-insights', label: 'Games', icon: BarChart3 },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleLanguageMenu = () => {
    setIsLanguageMenuOpen(!isLanguageMenuOpen);
  };

  const handleLanguageChange = (languageCode) => {
    changeLanguage(languageCode);
    setIsLanguageMenuOpen(false);
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('userToken');
    setUserToken(null);
    setIsAuthenticated(false);
    window.location.href = '/login';
  };

  const handleLogin = () => {
    window.location.href = '/login';
  };

  return (
    <>
      {/* Government Header Strip */}
      <div className="bg-gradient-to-r from-orange-500 via-white to-green-500 h-1"></div>
      
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            {/* Logo and Brand */}
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <a href="/" className="flex items-center">
                  <img
                    className="w-20 h-20"
                    src="sih.png"
                    alt="YUVA YOJNA Logo"
                  />
                </a>
              </div>
            </div>

            {/* Desktop Navigation - Only show if authenticated */}
            {isAuthenticated && (
              <div className="hidden md:flex items-center space-x-6">
                {navigationLinks.map((link) => {
                  const IconComponent = link.icon;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      className="flex flex-col items-center px-3 py-2 text-gray-600 hover:text-yellow-600 transition-colors duration-200 group"
                    >
                      <IconComponent className="w-5 h-5 mb-1 group-hover:scale-110 transition-transform duration-200" />
                      <span className="text-xs font-medium">
                        <TranslatedText>{link.label}</TranslatedText>
                      </span>
                    </a>
                  );
                })}
              </div>
            )}

            {/* Desktop Auth and Language Section */}
            <div className="hidden md:flex items-center space-x-3">
              {/* Language Selector */}
              <div className="relative">
                <button
                  onClick={toggleLanguageMenu}
                  className="flex items-center px-3 py-2 text-gray-600 hover:text-yellow-600 hover:bg-yellow-50 rounded-full transition-all duration-200"
                >
                  <Globe className="w-4 h-4 mr-2" />
                  <span className="text-sm font-medium mr-1">
                    {availableLanguages[currentLanguage]?.flag} {availableLanguages[currentLanguage]?.name}
                  </span>
                  <ChevronDown className="w-3 h-3" />
                </button>

                {/* Language Dropdown */}
                {isLanguageMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50 max-h-64 overflow-y-auto">
                    {Object.entries(availableLanguages).map(([code, language]) => (
                      <button
                        key={code}
                        onClick={() => handleLanguageChange(code)}
                        className={`w-full px-4 py-3 text-left hover:bg-yellow-50 transition-colors duration-200 flex items-center ${
                          currentLanguage === code ? 'bg-yellow-100 text-yellow-700' : 'text-gray-700'
                        }`}
                      >
                        <span className="mr-3">{language.flag}</span>
                        <span className="text-sm font-medium">{language.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {isAuthenticated ? (
                <>
                  {/* Profile/Username Display */}
                  <div className="flex items-center px-4 py-2 bg-yellow-50 rounded-full">
                    <User className="w-5 h-5 text-yellow-600 mr-2" />
                    <span className="text-sm font-medium text-gray-700">
                      <TranslatedText>Profile</TranslatedText>
                    </span>
                  </div>
                  
                  {/* Logout Button */}
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2 text-sm font-medium text-yellow-700 hover:text-white hover:bg-yellow-500 rounded-full transition-all duration-200"
                  >
                    <TranslatedText>Logout</TranslatedText>
                  </button>
                </>
              ) : (
                <button
                  onClick={handleLogin}
                  className="flex items-center px-6 py-2 text-sm font-medium text-white bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 rounded-full transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  <span><TranslatedText>Login</TranslatedText></span>
                </button>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={toggleMobileMenu}
                className="inline-flex items-center justify-center p-2 rounded-lg text-gray-600 hover:text-yellow-600 hover:bg-yellow-50 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white shadow-lg">
            <div className="px-4 pt-2 pb-3 space-y-2">
              {/* Mobile Language Selector */}
              <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center mb-2">
                  <Globe className="w-4 h-4 mr-2 text-gray-600" />
                  <span className="text-sm font-medium text-gray-700">
                    <TranslatedText>Select Language</TranslatedText>
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(availableLanguages).slice(0, 8).map(([code, language]) => (
                    <button
                      key={code}
                      onClick={() => handleLanguageChange(code)}
                      className={`px-3 py-2 text-left rounded-md text-xs flex items-center ${
                        currentLanguage === code 
                          ? 'bg-yellow-200 text-yellow-800' 
                          : 'bg-white text-gray-700 hover:bg-yellow-50'
                      }`}
                    >
                      <span className="mr-2">{language.flag}</span>
                      <span>{language.name}</span>
                    </button>
                  ))}
                </div>
                {Object.keys(availableLanguages).length > 8 && (
                  <div className="mt-2 max-h-32 overflow-y-auto">
                    {Object.entries(availableLanguages).slice(8).map(([code, language]) => (
                      <button
                        key={code}
                        onClick={() => handleLanguageChange(code)}
                        className={`w-full px-3 py-2 text-left rounded-md text-xs flex items-center mt-1 ${
                          currentLanguage === code 
                            ? 'bg-yellow-200 text-yellow-800' 
                            : 'bg-white text-gray-700 hover:bg-yellow-50'
                        }`}
                      >
                        <span className="mr-2">{language.flag}</span>
                        <span>{language.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {isAuthenticated ? (
                <>
                  {/* Navigation Links for authenticated users */}
                  {navigationLinks.map((link) => {
                    const IconComponent = link.icon;
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        className="flex flex-col items-center py-4 px-3 text-gray-600 hover:text-yellow-600 hover:bg-yellow-50 rounded-lg transition-all duration-200"
                      >
                        <IconComponent className="w-6 h-6 mb-2" />
                        <span className="text-sm font-medium">
                          <TranslatedText>{link.label}</TranslatedText>
                        </span>
                      </a>
                    );
                  })}
                  
                  {/* Mobile Profile and Logout Section */}
                  <div className="pt-4 mt-4 space-y-2">
                    <div className="flex items-center justify-center py-3 px-4 bg-yellow-50 rounded-lg">
                      <User className="w-5 h-5 text-yellow-600 mr-2" />
                      <span className="text-sm font-medium text-gray-700">
                        <TranslatedText>Profile</TranslatedText>
                      </span>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full py-3 px-4 text-sm font-medium text-yellow-700 hover:text-white hover:bg-yellow-500 rounded-lg transition-all duration-200"
                    >
                      <TranslatedText>Logout</TranslatedText>
                    </button>
                  </div>
                </>
              ) : (
                <div className="py-4">
                  <button
                    onClick={handleLogin}
                    className="w-full flex items-center justify-center px-4 py-3 text-base font-medium text-white bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 rounded-lg transition-all duration-200 shadow-md"
                  >
                    <LogIn className="w-5 h-5 mr-2" />
                    <span><TranslatedText>Login to Access Dashboard</TranslatedText></span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Click outside to close language dropdown */}
      {isLanguageMenuOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsLanguageMenuOpen(false)}
        ></div>
      )}
    </>
  );
};

export default Navbar;