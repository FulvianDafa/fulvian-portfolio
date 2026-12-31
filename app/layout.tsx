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
  title: "Fulvian: QA Engineer Who Builds",
  description: "Portfolio of Mochammad Fulvian Dafa Pranaja, a QA engineer who also builds web apps: test automation, self-healing Selenium research, and four case studies.",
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
