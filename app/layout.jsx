import './globals.css';

export const metadata = {
  title: "Resin Galleria | Handmade Resin Gifts, Home D\u00e9cor & Accessories",
  description: "Browse handmade resin nikkah keepsakes, Quranic home d\u00e9cor and accessories by Resin Galleria.",
  icons: { icon: '/assets/resin-icon.png' },
};

export const viewport = { themeColor: '#fbf6ec', colorScheme: 'light dark', viewportFit: 'cover' };

const themeBootstrap = "(() => {\n  try {\n    const savedTheme = localStorage.getItem('resin-galleria-theme');\n    if (savedTheme === 'dark' || savedTheme === 'light') {\n      document.documentElement.dataset.theme = savedTheme;\n    }\n  } catch {}\n})();";

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
