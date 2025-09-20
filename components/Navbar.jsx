"use client";
import { useState, useEffect, useRef } from 'react';
import VoiceControlProvider from '@/context/VoiceControlContext';
import { Menu, X, User, Brain, Briefcase, FolderOpen, FileText, BarChart3, Home, LogOut, Settings, LogIn, Globe, ChevronDown, Mic, MicOff } from 'lucide-react';
import { useTranslation } from '@/context/TranslationContext';
import TranslatedText from '@/app/language/page';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
  const [userToken, setUserToken] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [voiceFeedback, setVoiceFeedback] = useState('');
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(false);
  
  const recognitionRef = useRef(null);
  const speechSynthesisRef = useRef(null);
  
  // Use the real translation context
  const { currentLanguage, changeLanguage, availableLanguages } = useTranslation();

  // Check for userToken on component mount
  useEffect(() => {
    const token = localStorage.getItem('userToken');
    setUserToken(token);
  }, []);

  const navigationLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: Home, voiceCommands: ['dashboard', 'home', 'home tab', 'dashboard tab'] },
    { href: '/skills', label: 'Skills', icon: Brain, voiceCommands: ['skills', 'skill', 'skills tab', 'skill tab'] },
    { href: '/community/feed', label: 'community', icon: Briefcase, voiceCommands: ['jobs', 'job', 'jobs tab', 'job tab'] },
    { href: '/project', label: 'Projects', icon: FolderOpen, voiceCommands: ['projects', 'project', 'projects tab', 'project tab'] },
    { href: '/dashboard/ai-insights', label: 'Games', icon: BarChart3, voiceCommands: ['games', 'game', 'games tab', 'game tab', 'ai insights'] },
     { href: '/register', label: 'register', icon: BarChart3, voiceCommands: ['games', 'game', 'games tab', 'game tab', 'ai insights'] },
  ];

  // Voice command mappings with proper language names
  const voiceCommands = {
    // Navigation commands
    'home': () => navigateToPage('/dashboard'),
    'dashboard': () => navigateToPage('/dashboard'),
    'skills': () => navigateToPage('/skills'),
    'jobs': () => navigateToPage('/dashboard/jobs'),
    'projects': () => navigateToPage('/dashboard/projects'),
    'games': () => navigateToPage('/dashboard/ai-insights'),
    
    // Language commands
    'change language': () => {
      setIsLanguageMenuOpen(true);
      speak('Language menu opened. Say a language name to select it.');
    },
    'language': () => {
      setIsLanguageMenuOpen(true);
      speak('Language menu opened. Say a language name to select it.');
    },
    
    // Language selection commands with proper language codes
    'english': () => handleVoiceLanguageChange('en'),
    'hindi': () => handleVoiceLanguageChange('hi'),
    'hindustani': () => handleVoiceLanguageChange('hi'),
    'spanish': () => handleVoiceLanguageChange('es'),
    'french': () => handleVoiceLanguageChange('fr'),
    'german': () => handleVoiceLanguageChange('de'),
    'japanese': () => handleVoiceLanguageChange('ja'),
    'chinese': () => handleVoiceLanguageChange('zh'),
    'arabic': () => handleVoiceLanguageChange('ar'),
    
    // Alternative language commands
    'switch to english': () => handleVoiceLanguageChange('en'),
    'switch to hindi': () => handleVoiceLanguageChange('hi'),
    'switch to spanish': () => handleVoiceLanguageChange('es'),
    'switch to french': () => handleVoiceLanguageChange('fr'),
    'switch to german': () => handleVoiceLanguageChange('de'),
    'switch to japanese': () => handleVoiceLanguageChange('ja'),
    'switch to chinese': () => handleVoiceLanguageChange('zh'),
    'switch to arabic': () => handleVoiceLanguageChange('ar'),
    
    // Menu commands
    'open menu': () => {
      setIsMobileMenuOpen(true);
      speak('Mobile menu opened');
    },
    'close menu': () => {
      setIsMobileMenuOpen(false);
      speak('Menu closed');
    },
    'menu': () => {
      setIsMobileMenuOpen(!isMobileMenuOpen);
      speak(isMobileMenuOpen ? 'Menu closed' : 'Menu opened');
    },
    
    // Auth commands
    'logout': () => handleLogout(),
    'log out': () => handleLogout(),
    'login': () => handleLogin(),
    'log in': () => handleLogin(),
    
    // Control commands
    'stop listening': () => {
      stopListening();
      speak('Voice control stopped');
    },
    'help': () => {
      const helpText = 'You can say: home, skills, jobs, projects, games, change language, logout, open menu, close menu, or any language name like english, hindi, spanish.';
      speak(helpText);
    },
    'commands': () => {
      const helpText = 'Available commands: navigate to dashboard, skills, jobs, projects, games. Change language by saying english, hindi, spanish, french, german, japanese, chinese, or arabic. Say menu to open or close menu, logout to sign out, or help for this message.';
      speak(helpText);
    }
  };

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== 'undefined' && 'webkitSpeechRecognition' in window) {
      const recognition = new window.webkitSpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
        console.log('Voice recognition started');
      };

      recognition.onend = () => {
        setIsListening(false);
        if (isVoiceEnabled) {
          // Restart recognition if voice is still enabled
          setTimeout(() => {
            recognition.start();
          }, 100);
        }
      };

      recognition.onresult = (event) => {
        const current = event.resultIndex;
        const transcript = event.results[current][0].transcript.toLowerCase().trim();
        
        setTranscript(transcript);
        
        if (event.results[current].isFinal) {
          console.log('Final transcript:', transcript);
          processVoiceCommand(transcript);
        }
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }

    // Initialize speech synthesis
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      speechSynthesisRef.current = window.speechSynthesis;
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [isVoiceEnabled]);

  const speak = (text) => {
    if (speechSynthesisRef.current) {
      // Cancel any ongoing speech
      speechSynthesisRef.current.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 0.8;
      
      setVoiceFeedback(text);
      speechSynthesisRef.current.speak(utterance);
      
      // Clear feedback after speech
      utterance.onend = () => {
        setVoiceFeedback('');
      };
    }
  };

  const startListening = () => {
    if (recognitionRef.current) {
      setIsVoiceEnabled(true);
      recognitionRef.current.start();
      speak('Voice control activated. Say help for available commands.');
    }
  };

  const stopListening = () => {
    setIsVoiceEnabled(false);
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsListening(false);
  };

  const processVoiceCommand = (transcript) => {
    console.log('Processing command:', transcript);
    
    // Check for exact matches first
    if (voiceCommands[transcript]) {
      voiceCommands[transcript]();
      return;
    }
    
    // Check for partial matches
    for (const [command, action] of Object.entries(voiceCommands)) {
      if (transcript.includes(command)) {
        action();
        return;
      }
    }
    
    // Check navigation links with their voice commands
    for (const link of navigationLinks) {
      for (const voiceCommand of link.voiceCommands) {
        if (transcript.includes(voiceCommand)) {
          navigateToPage(link.href);
          return;
        }
      }
    }
    
    // Check for language names that might not be in exact commands
    const languageMap = {
      'english': 'en',
      'hindi': 'hi',
      'hindustani': 'hi',
      'spanish': 'es',
      'french': 'fr',
      'german': 'de',
      'japanese': 'ja',
      'chinese': 'zh',
      'arabic': 'ar'
    };
    
    for (const [langName, langCode] of Object.entries(languageMap)) {
      if (transcript.includes(langName)) {
        handleVoiceLanguageChange(langCode);
        return;
      }
    }
    
    // If no command found
    speak('Command not recognized. Say help for available commands.');
  };

  const navigateToPage = (href) => {
    const pageName = href.split('/').pop() || 'dashboard';
    speak(`Navigating to ${pageName}`);
    window.location.href = href;
  };

  const handleVoiceLanguageChange = (languageCode) => {
    if (availableLanguages[languageCode]) {
      changeLanguage(languageCode);
      setIsLanguageMenuOpen(false);
      speak(`Language changed to ${availableLanguages[languageCode].name}`);
    } else {
      speak('Language not available');
    }
  };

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
    speak('Logged out successfully');
    window.location.href = '/login';
  };

  const handleLogin = () => {
    speak('Redirecting to login page');
    window.location.href = '/login';
  };

  return (
    <>
      {/* Voice Control Indicator */}
      {(isListening || voiceFeedback) && (
        <div className="fixed top-0 left-1/2 transform -translate-x-1/2 z-50 bg-blue-600 text-white px-4 py-2 rounded-b-lg shadow-lg">
          <div className="flex items-center space-x-2">
            {isListening && (
              <>
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-sm">Listening...</span>
              </>
            )}
            {transcript && (
              <span className="text-sm italic">"{transcript}"</span>
            )}
            {voiceFeedback && (
              <span className="text-sm font-medium">{voiceFeedback}</span>
            )}
          </div>
        </div>
      )}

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
                    src="/sih.png"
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
              {/* Voice Control Button */}
              {/* <button
                onClick={isVoiceEnabled ? stopListening : startListening}
                className={`p-3 rounded-full transition-all duration-200 ${
                  isVoiceEnabled
                    ? 'bg-red-100 text-red-600 hover:bg-red-200'
                    : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
                } ${isListening ? 'animate-pulse' : ''}`}
                title={isVoiceEnabled ? 'Stop Voice Control' : 'Start Voice Control'}
              >
                {isVoiceEnabled ? (
                  <MicOff className="w-5 h-5" />
                ) : (
                  <Mic className="w-5 h-5" />
                )}
              </button> */}
              <VoiceControlProvider></VoiceControlProvider>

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
                    <div className="p-2 bg-blue-50 text-blue-700 text-xs">
                      💡 Say language name or click to select
                    </div>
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
            <div className="md:hidden flex items-center space-x-2">
              {/* Voice Control Button for Mobile */}
              <button
                onClick={isVoiceEnabled ? stopListening : startListening}
                className={`p-2 rounded-full transition-all duration-200 ${
                  isVoiceEnabled
                    ? 'bg-red-100 text-red-600 hover:bg-red-200'
                    : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
                } ${isListening ? 'animate-pulse' : ''}`}
                title={isVoiceEnabled ? 'Stop Voice Control' : 'Start Voice Control'}
              >
                {isVoiceEnabled ? (
                  <MicOff className="w-5 h-5" />
                ) : (
                  <Mic className="w-5 h-5" />
                )}
              </button>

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
              {/* Voice Control Info */}
              <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center">
                    <Mic className="w-4 h-4 mr-2 text-blue-600" />
                    <span className="text-sm font-medium text-blue-700">Voice Control</span>
                  </div>
                  <button
                    onClick={isVoiceEnabled ? stopListening : startListening}
                    className={`px-3 py-1 text-xs rounded-full ${
                      isVoiceEnabled ? 'bg-red-200 text-red-700' : 'bg-blue-200 text-blue-700'
                    }`}
                  >
                    {isVoiceEnabled ? 'Stop' : 'Start'}
                  </button>
                </div>
                <p className="text-xs text-blue-600">
                  Say commands like "home", "skills", "change language", "english", or "hindi"
                </p>
              </div>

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