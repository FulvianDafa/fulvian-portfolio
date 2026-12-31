import type { Metadata } from "next";
import { CustomCursor } from "@/components/portfolio/custom-cursor";
import { ThemeProvider } from "@/components/portfolio/theme-provider";
import "./globals.css";

const themeInitScript = `
(() => {
  try {
    const saved = localStorage.getItem("fulvian-portfolio-theme");
    const valid = saved === "default" || saved === "light" || saved === "ironman" || saved === "barcelona";
    const theme = valid ? saved : "default";
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme === "light" ? "light" : "dark";
  } catch {
    document.documentElement.dataset.theme = "default";
  }
})();
`;

export const metadata: Metadata = {
  title: "Fulvian: Software Engineer, Web Development & QA",
  description: "Portfolio of Mochammad Fulvian Dafa Pranaja, a software engineer focused on web development and QA engineering, with four case studies and self-healing Selenium research.",
  robots: { index: false, follow: false },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="default" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          {children}
          <CustomCursor />
        </ThemeProvider>
      </body>
    </html>
  );
}
