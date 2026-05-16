import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aditya Mohandas | Software Engineer",
  description:
    "Portfolio for Aditya Mohandas, a software engineer focused on full-stack platforms, backend systems, AI workflows, and cloud infrastructure.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('portfolio-theme');if(!t){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}var r=document.documentElement;r.classList.remove('theme-light','theme-dark');r.dataset.theme=t;r.classList.add(t==='light'?'theme-light':'theme-dark');r.style.colorScheme=t}catch(e){document.documentElement.dataset.theme='dark';document.documentElement.classList.add('theme-dark')}`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
