"use client";
import { useState, useEffect, useRef } from 'react';
import { useSession } from "next-auth/react";
import VoiceControlProvider from '@/context/VoiceControlContext';
import { 
  Menu, 
  X, 
  User, 
  Brain, 
  Briefcase, 
  FolderOpen, 
  FileText, 
  BarChart3, 
  Home, 
  LogOut, 
  Settings, 
  LogIn, 
  Globe, 
  ChevronDown, 
  Mic, 
  MicOff,
  UserCircle,
  Users
} from 'lucide-react';
import { useTranslation } from '@/context/TranslationContext';
import TranslatedText from '@/app/language/page';

const Navbar = () => {
  const { data: session, status } = useSession();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
  const [userToken, setUserToken] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [voiceFeedback, setVoiceFeedback] = useState('');
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(false);
  
  const recognitionRef = useRef(null);
  const speechSynthesisRef = useRef(null);
  
  const { currentLanguage, changeLanguage, availableLanguages } = useTranslation();

useEffect(() => {
  checkAuthStatus();
}, [session]);

const checkAuthStatus = async () => {
  try {
    if (session?.user) {
      setUserProfile({
        name: session.user.name,
        email: session.user.email,
        picture: session.user.image
      });
      setIsAuthenticated(true);
      return;
    }

    const yuvaToken = localStorage.getItem('yuvaToken');
    if (yuvaToken) {
      setUserToken(yuvaToken);
      setIsAuthenticated(true);

      try {
        const response = await fetch('/api/user/profile', {
          headers: {
            'Authorization': `Bearer ${yuvaToken}`
          }
        });

        if (response.ok) {
          const userProfileData = await response.json();
          setUserProfile(userProfileData);
        }
      } catch (profileError) {
        console.error('Error fetching user profile with YUVA token:', profileError);
      }
    } else {
      setIsAuthenticated(false);
      setUserProfile(null);
      setUserToken(null);
    }
  } catch (error) {
    console.error('Error checking authentication status:', error);
    setIsAuthenticated(false);
    setUserProfile(null);
    setUserToken(null);
  }
};

  const navigationLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: Home, voiceCommands: ['dashboard', 'home', 'home tab', 'dashboard tab'] },
    { href: '/skills', label: 'Skills', icon: Brain, voiceCommands: ['skills', 'skill', 'skills tab', 'skill tab'] },
    { href: '/dashboard/jobs', label: 'Jobs', icon: Briefcase, voiceCommands: ['jobs', 'job', 'jobs tab', 'job tab'] },
    { href: '/dashboard/projects', label: 'Projects', icon: FolderOpen, voiceCommands: ['projects', 'project', 'projects tab', 'project tab'] },
    { href: '/dashboard/ai-insights', label: 'Games', icon: BarChart3, voiceCommands: ['games', 'game', 'games tab', 'game tab', 'ai insights'] },
  ];

  const voiceCommands = {
    'home': () => navigateToPage('/dashboard'),
    'dashboard': () => navigateToPage('/dashboard'),
    'skills': () => navigateToPage('/skills'),
    'jobs': () => navigateToPage('/dashboard/jobs'),
    'projects': () => navigateToPage('/dashboard/projects'),
    'games': () => navigateToPage('/dashboard/ai-insights'),
    
    'change language': () => {
      setIsLanguageMenuOpen(true);
      speak('Language menu opened. Say a language name to select it.');
    },
    'language': () => {
      setIsLanguageMenuOpen(true);
      speak('Language menu opened. Say a language name to select it.');
    },
    
    'english': () => handleVoiceLanguageChange('en'),
    'hindi': () => handleVoiceLanguageChange('hi'),
    'hindustani': () => handleVoiceLanguageChange('hi'),
    'spanish': () => handleVoiceLanguageChange('es'),
    'french': () => handleVoiceLanguageChange('fr'),
    'german': () => handleVoiceLanguageChange('de'),
    'japanese': () => handleVoiceLanguageChange('ja'),
    'chinese': () => handleVoiceLanguageChange('zh'),
    'arabic': () => handleVoiceLanguageChange('ar'),
    
    'switch to english': () => handleVoiceLanguageChange('en'),
    'switch to hindi': () => handleVoiceLanguageChange('hi'),
    'switch to spanish': () => handleVoiceLanguageChange('es'),
    'switch to french': () => handleVoiceLanguageChange('fr'),
    'switch to german': () => handleVoiceLanguageChange('de'),
    'switch to japanese': () => handleVoiceLanguageChange('ja'),
    'switch to chinese': () => handleVoiceLanguageChange('zh'),
    'switch to arabic': () => handleVoiceLanguageChange('ar'),
    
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
    
    'logout': () => handleLogout(),
    'log out': () => handleLogout(),
    'login': () => handleLogin(),
    'log in': () => handleLogin(),
    'profile': () => handleProfileClick(),
    
    'stop listening': () => {
      stopListening();
      speak('Voice control stopped');
    },
    'help': () => {
      const helpText = 'You can say: home, skills, jobs, projects, games, change language, logout, profile, open menu, close menu, or any language name like english, hindi, spanish.';
      speak(helpText);
    },
    'commands': () => {
      const helpText = 'Available commands: navigate to dashboard, skills, jobs, projects, games. Change language by saying english, hindi, spanish, french, german, japanese, chinese, or arabic. Say menu to open or close menu, logout to sign out, profile to view profile, or help for this message.';
      speak(helpText);
    }
  };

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
      speechSynthesisRef.current.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 0.8;
      
      setVoiceFeedback(text);
      speechSynthesisRef.current.speak(utterance);
      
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
    
    if (voiceCommands[transcript]) {
      voiceCommands[transcript]();
      return;
    }
    
    for (const [command, action] of Object.entries(voiceCommands)) {
      if (transcript.includes(command)) {
        action();
        return;
      }
    }
    
    for (const link of navigationLinks) {
      for (const voiceCommand of link.voiceCommands) {
        if (transcript.includes(voiceCommand)) {
          navigateToPage(link.href);
          return;
        }
      }
    }
    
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

  const handleProfileClick = () => {
    if (userProfile) {
      speak('Opening profile page');
      window.location.href = '/profiles';
    } else if (userToken) {
      speak('Opening user profile');
      window.location.href = `/user/profile/${userToken}`;
    }
  };

  const handleLogout = async () => {
    try {
     if (session) {
      const { signOut } = await import("next-auth/react");
      await signOut({ callbackUrl: "/" });}
      localStorage.removeItem('yuvaToken');
      localStorage.removeItem('userToken');
      
      setUserToken(null);
      setUserProfile(null);
      setIsAuthenticated(false);

      window.location.href = '/login';
    } catch (error) {
      console.error('Logout error:', error);
      localStorage.clear();
      window.location.href = '/login';
    }
  };

  const handleLogin = () => {
    speak('Redirecting to login page');
    window.location.href = '/register';
  };

  return (
    <>
      {(isListening || voiceFeedback) && (
        <div className="fixed top-0 left-1/2 transform -translate-x-1/2 z-50 bg-green-600 text-white px-4 py-2 rounded-b-lg shadow-lg">
          <div className="flex items-center space-x-2">
            {isListening && (
              <>
                <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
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

      <div className="bg-gradient-to-r from-orange-500 via-white to-green-500 h-1"></div>
      
      <nav className="bg-white shadow-lg border-b border-green-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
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

            {isAuthenticated && (
              <div className="hidden md:flex items-center space-x-8">
                {navigationLinks.map((link) => {
                  const IconComponent = link.icon;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      className="flex flex-col items-center px-4 py-2 text-gray-600 hover:text-green-600 transition-colors duration-200 group"
                    >
                      <IconComponent className="w-6 h-6 mb-1 group-hover:scale-110 transition-transform duration-200" />
                      <span className="text-xs font-medium">
                        <TranslatedText>{link.label}</TranslatedText>
                      </span>
                    </a>
                  );
                })}
              </div>
            )}

            <div className="hidden md:flex items-center space-x-4">
              <VoiceControlProvider />

              <div className="relative">
                <button
                  onClick={toggleLanguageMenu}
                  className="flex items-center px-4 py-2 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all duration-200 border border-gray-200 hover:border-green-300"
                >
                  <Globe className="w-5 h-5 mr-2" />
                  <span className="text-sm font-medium mr-2">
                    {availableLanguages[currentLanguage]?.flag} {availableLanguages[currentLanguage]?.name}
                  </span>
                  <ChevronDown className="w-4 h-4" />
                </button>

                {isLanguageMenuOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-xl border border-gray-200 z-50 max-h-64 overflow-y-auto">
                    <div className="p-3 bg-green-50 text-green-700 text-xs border-b border-green-100">
                      <Mic className="w-3 h-3 inline mr-1" />
                      Say language name or click to select
                    </div>
                    {Object.entries(availableLanguages).map(([code, language]) => (
                      <button
                        key={code}
                        onClick={() => handleLanguageChange(code)}
                        className={`w-full px-4 py-3 text-left hover:bg-green-50 transition-colors duration-200 flex items-center ${
                          currentLanguage === code ? 'bg-green-100 text-green-700' : 'text-gray-700'
                        }`}
                      >
                        <span className="mr-3 text-lg">{language.flag}</span>
                        <span className="text-sm font-medium">{language.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {isAuthenticated ? (
                <>
                 <button
                  onClick={handleProfileClick}
                  className="flex items-center px-4 py-2 bg-green-50 hover:bg-green-100 rounded-lg transition-all duration-200 border border-green-200 hover:border-green-300"
                >
                  {(session?.user?.image || userProfile?.picture || userProfile?.image) ? (
                    <img
                      src={session?.user?.image || userProfile?.picture || userProfile?.image}
                      alt="Profile"
                      className="w-8 h-8 rounded-full inline-block mr-2 object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        const fallback = document.createElement('div');
                        fallback.className = 'w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-2';
                        fallback.innerHTML = '<svg class="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"></path></svg>';
                        e.target.parentNode.insertBefore(fallback, e.target);
                      }}
                    />
                  ) : (
                    <UserCircle className="w-8 h-8 text-green-600 mr-2" />
                  )}
                  
                  <div className="text-left">
                    <div className="text-sm font-medium text-gray-700">
                      {session?.user?.name.slice(0, 8) || userProfile?.name || 'Profile'}
                    </div>
                  </div>
                </button>
               

               
                </>
              ) : (
                <button
                  onClick={handleLogin}
                  className="flex items-center px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  <Users className="w-4 h-4 mr-2" />
                  <span><TranslatedText>Register</TranslatedText></span>
                </button>
              )}
            </div>

            <div className="md:hidden flex items-center space-x-2">
              <button
                onClick={toggleMobileMenu}
                className="inline-flex items-center justify-center p-2 rounded-lg text-gray-600 hover:text-green-600 hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-green-400"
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

        {isMobileMenuOpen && (
          <div className="md:hidden bg-white shadow-lg border-t border-green-100">
            <div className="px-4 pt-2 pb-3 space-y-3">
              <div className="mb-4">
                <VoiceControlProvider />
              </div>

              <div className="mb-4 p-4 bg-green-50 rounded-xl border border-green-100">
                <div className="flex items-center mb-3">
                  <Globe className="w-5 h-5 mr-2 text-green-600" />
                  <span className="text-sm font-medium text-green-700">
                    <TranslatedText>Select Language</TranslatedText>
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(availableLanguages).slice(0, 8).map(([code, language]) => (
                    <button
                      key={code}
                      onClick={() => handleLanguageChange(code)}
                      className={`px-3 py-2 text-left rounded-lg text-xs flex items-center ${
                        currentLanguage === code 
                          ? 'bg-green-200 text-green-800 border border-green-300' 
                          : 'bg-white text-gray-700 hover:bg-green-50 border border-gray-200'
                      }`}
                    >
                      <span className="mr-2 text-base">{language.flag}</span>
                      <span className="font-medium">{language.name}</span>
                    </button>
                  ))}
                </div>
                  
                {Object.keys(availableLanguages).length > 8 && (
                  <div className="mt-2 max-h-32 overflow-y-auto">
                    {Object.entries(availableLanguages).slice(8).map(([code, language]) => (
                      <button
                        key={code}
                        onClick={() => handleLanguageChange(code)}
                        className={`w-full px-3 py-2 text-left rounded-lg text-xs flex items-center mt-1 ${
                          currentLanguage === code 
                            ? 'bg-green-200 text-green-800 border border-green-300' 
                            : 'bg-white text-gray-700 hover:bg-green-50 border border-gray-200'
                        }`}
                      >
                        <span className="mr-2 text-base">{language.flag}</span>
                        <span className="font-medium">{language.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {isAuthenticated ? (
                <>
                  {navigationLinks.map((link) => {
                    const IconComponent = link.icon;
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        className="flex items-center py-4 px-4 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all duration-200 border border-gray-200 hover:border-green-300"
                      >
                        <IconComponent className="w-6 h-6 mr-4" />
                        <span className="text-sm font-medium">
                          <TranslatedText>{link.label}</TranslatedText>
                        </span>
                      </a>
                    );
                  })}
                  
                  <button
                    onClick={handleProfileClick}
                    className="w-full flex items-center justify-center py-4 px-4 bg-green-50 hover:bg-green-100 rounded-lg border border-green-200 hover:border-green-300 transition-all duration-200"
                  >
                    {(session?.user?.image || userProfile?.picture || userProfile?.image) ? (
                      <img 
                        src={session?.user?.image || userProfile?.picture || userProfile?.image} 
                        alt="Profile" 
                        className="w-8 h-8 rounded-full mr-3 border-2 border-green-300 object-cover"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          const fallback = document.createElement('div');
                          fallback.className = 'w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-3 border-2 border-green-300';
                          fallback.innerHTML = '<svg class="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"></path></svg>';
                          e.target.parentNode.insertBefore(fallback, e.target);
                        }}
                      />
                    ) : (
                      <UserCircle className="w-8 h-8 text-green-600 mr-3" />
                    )}
                    <div className="flex-1 text-left">
                      <div className="text-sm font-medium text-gray-700">
                        {session?.user?.name || userProfile?.name || <TranslatedText>Profile</TranslatedText>}
                      </div>
                    </div>
                  </button>
                  
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center py-4 px-4 text-sm font-medium text-red-600 hover:text-white hover:bg-red-500 border border-red-200 hover:border-red-500 rounded-lg transition-all duration-200"
                  >
                    <LogOut className="w-5 h-5 mr-2" />
                    <TranslatedText>Logout</TranslatedText>
                  </button>
                </>
              ) : (
                <div className="py-4">
                  <button
                    onClick={handleLogin}
                    className="w-full flex items-center justify-center px-4 py-4 text-base font-medium text-white bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 rounded-lg transition-all duration-200 shadow-md"
                  >
                    <Users className="w-5 h-5 mr-2" />
                    <span><TranslatedText>Register to Access Dashboard</TranslatedText></span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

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