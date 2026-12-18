import type { Metadata } from "next";
import "./globals.css";
import { BgAudioProvider } from "@/components/BgAudioProvider";
import { BgMusicToggle } from "@/components/BgMusicToggle";

export const metadata: Metadata = {
  title: "Happy Anniversary 💕",
  description:
    "Sebuah halaman spesial untuk merayakan hari jadi kita bersama. Terima kasih untuk setiap momen indah yang telah kita lalui.",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>💕</text></svg>",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased">
        <BgAudioProvider>
          {children}
          <BgMusicToggle />
        </BgAudioProvider>
      </body>
    </html>
  );
}
