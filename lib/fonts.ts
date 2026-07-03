import { Gugi, Inter, JetBrains_Mono, Instrument_Serif } from "next/font/google";

// Kept for the vanity-import redirect pages.
export const gugi = Gugi({ weight: "400", subsets: ["latin"] });

// performative-ui expects these three families. We load them via next/font and
// remap the library's --pui-font-* tokens onto these CSS variables in globals.css.
export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700", "800"],
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500", "700"],
});

export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: "400",
  style: ["normal", "italic"],
});
