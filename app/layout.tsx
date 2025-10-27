import LightRays from '@/components/LightRays';
import type { Metadata } from "next";
import { Schibsted_Grotesk,Martian_Mono} from "next/font/google";
import "./globals.css";
import Navbar from '@/components/Navbar';

const SchibstedGrotesk = Schibsted_Grotesk({
  variable: "--font-schibsted-grotesk",
  subsets: ["latin"],
});

const MartianMono = Martian_Mono({
  variable: "--font-martian-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DevEvent",
  description: "The Every Dev Event.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${SchibstedGrotesk.variable} ${MartianMono.variable} min-h-screen antialiased`}
      >
        <Navbar/>

{/* <div style={{ width: '100%', height: '600px', position: 'relative' }}> */}
<div className='absolute inset-0 top-0 z-[-1] min-h-screen'>

  <LightRays
    raysOrigin="top-center-offset"
    raysColor="#5dfeca"
    raysSpeed={1.5}
    lightSpread={1.3}
    rayLength={1.3}
    followMouse={true}
    mouseInfluence={0.02}
    noiseAmount={0.0}
    distortion={0.01}
    // className="custom-rays"
    />
    </div>
{/* </div> */}
      <main>

        {children}
      </main>
      </body>
    </html>
  );
}
