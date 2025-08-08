import { Ovo, Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./ThemeContext"; // Import

const ovo = Ovo({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-ovo",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata = {
  title: "Muhammad Awais | Front-End Developer",
  description: "Portfolio of Muhammad Awais, a Front-End Web Developer based in Pakistan.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${ovo.variable} ${outfit.variable}`}>
      <body className="scroll-smooth bg-white text-black dark:bg-black dark:text-white">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
