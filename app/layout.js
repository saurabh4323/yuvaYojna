import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./accessibility.css"; // Add this import for accessibility styles
import Provider from "./sessionProvider";
import Navbar from "@/components/Navbar";
import { TranslationProvider } from "@/context/TranslationContext";
import AutoTranslatePage from "@/components/AutoTranslatePage";
import VoiceControlProvider from "@/context/VoiceControlContext";
import VoiceControlButton from "@/components/VoiceControlButton";
import { AccessibilityProvider } from "@/context/AccessibilityContext"; // Add this import
import AccessibilityPanel from "@/components/AccessibilityPanel"; // Add this import

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Yuva Yojna",
  description: "Empowering Youth, Transforming India",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Provider>
          <TranslationProvider>
            <VoiceControlProvider>
              <AccessibilityProvider> {/* Wrap with AccessibilityProvider */}
                
              
                
                <Navbar />
                <AutoTranslatePage>
                  <main id="main-content"> {/* Add id for skip link */}
                    {children}
                  </main>
                </AutoTranslatePage>
                
                {/* Voice Control Button - Always visible */}
                <VoiceControlButton />
                
                {/* Accessibility Panel - Always available */}
                {/* <AccessibilityPanel /> */}
                
              </AccessibilityProvider>
            </VoiceControlProvider>
          </TranslationProvider>
        </Provider>
      </body>
    </html>
  );
}