import type { Metadata } from "next";
import "./globals.css";
import { getCurrentUser } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "DEVPATH — Learn. Build. Practice. Become a Software Engineer.",
  description:
    "Your complete developer journey from zero to job-ready software engineer through structured lessons, interactive coding labs, real-world projects, interview preparation, and reference guides.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let user = null;
  try {
    user = await getCurrentUser();
  } catch {
    user = null;
  }

  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('devpath-theme');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);}else{document.documentElement.setAttribute('data-theme','dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="antialiased selection:bg-[#3478ff]/35 selection:text-white">
        <AppShell
          user={
            user
              ? { id: user.id, name: user.name, email: user.email, role: user.role }
              : null
          }
        >
          {children}
          <Footer />
        </AppShell>
      </body>
    </html>
  );
}
