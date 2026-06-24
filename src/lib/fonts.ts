import localFont from "next/font/local";
import { Lora, Inter } from "next/font/google";

/**
 * Aileron is self-hosted (free for commercial use, supplied by client).
 * Source files live in /public/fonts/Aileron as .otf.
 * Run `npm run convert-fonts` locally (network required for the brotli
 * dependency) to generate .woff2 versions for production — once those
 * exist, swap the `src` paths below from .otf to .woff2 for smaller
 * payloads. .otf works fine in the meantime; modern browsers support it,
 * it's just heavier than woff2.
 */
export const aileron = localFont({
  src: [
    {
      path: "../../public/fonts/Aileron/Aileron-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Aileron/Aileron-SemiBold.otf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/Aileron/Aileron-Bold.otf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/Aileron/Aileron-Heavy.otf",
      weight: "800",
      style: "normal",
    },
    {
      path: "../../public/fonts/Aileron/Aileron-Black.otf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-aileron",
  display: "swap",
});

export const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});
