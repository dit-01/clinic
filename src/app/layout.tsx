
export const metadata: Metadata = {
  metadataBase: new URL("https://clinic-supabase-cyan.vercel.app"),

  title: {
    default: "УЗИ в Астане на дому | UZI Express Clinic",
    template: "%s | UZI Express Clinic",
  },

  description:
    "UZI Express Clinic — ультразвуковая диагностика в Астане. УЗИ на дому, ЭхоКГ, ЭКГ, УЗДГ сосудов и консультации специалистов.",

  applicationName: "UZI Express Clinic",

  keywords: [
    "УЗИ Астана",
    "УЗИ на дому Астана",
    "ЭхоКГ Астана",
    "ЭКГ Астана",
    "УЗДГ сосудов Астана",
    "UZI Express Clinic",
  ],

  openGraph: {
    title: "UZI Express Clinic — УЗИ в Астане",
    description:
      "Ультразвуковая диагностика в Астане. Запись на обследование.",
    url: "https://clinic-supabase-cyan.vercel.app",
    siteName: "UZI Express Clinic",
    locale: "ru_KZ",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};
