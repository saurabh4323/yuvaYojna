import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Provider from "./sessionProvider";
import Navbar from "@/components/Navbar";
import { TranslationProvider } from "@/context/TranslationContext";
import AutoTranslatePage from "@/components/AutoTranslatePage";
import VoiceControlProvider from "@/context/VoiceControlContext";
import VoiceControlButton from "@/components/VoiceControlButton";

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
          
            <Navbar />
            <AutoTranslatePage>
              <main>
                {children}
              </main>
            </AutoTranslatePage>
            
            
            {/* Voice Control Button - Always visible */}
            <VoiceControlButton />
          </VoiceControlProvider>
        </TranslationProvider>
        </Provider>
      </body>
    </html>
  );
}