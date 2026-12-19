"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import {
  ArrowRight, ArrowUp, Camera, Check, ChevronDown, ChevronLeft, ChevronRight,
  HeartPulse, Home, MapPin, Menu, MessageCircle, Phone, ShieldCheck, Stethoscope, X,
} from "lucide-react";

type Lang = "ru" | "kz";
type Category = "all" | "cardiology" | "ultrasound" | "doppler" | "other";

const copy = {
  ru: {
    nav: ["Главная", "Услуги", "О специалисте", "Документы", "Как прийти", "Отзывы", "Контакты"],
    hero: "УЗИ у вас дома",
    heroLead: "Комфортно. Профессионально. Заботно.",
    sub: "Ультразвуковая диагностика в клинике или на дому.",
    primary: "Написать в WhatsApp",
    secondary: "Посмотреть услуги",
  },
  kz: {
    nav: ["Басты бет", "Қызметтер", "Маман туралы", "Құжаттар", "Келу жолы", "Пікірлер", "Байланыс"],
    hero: "Үйде УДЗ",
    heroLead: "Жайлы. Кәсіби. Қамқорлықпен.",
    sub: "Сізге ыңғайлы уақытта үйде ультрадыбыстық диагностика.",
    primary: "WhatsApp-қа жазу",
    secondary: "Қызметтерді көру",
  },
};

const categories: { id: Category; ru: string; kz: string }[] = [
  { id: "all", ru: "Все услуги", kz: "Барлық қызметтер" },
  { id: "cardiology", ru: "Кардиология", kz: "Кардиология" },
  { id: "ultrasound", ru: "УЗИ", kz: "УДЗ" },
  { id: "doppler", ru: "УЗДГ", kz: "УДЗГ" },
  { id: "other", ru: "Другие услуги", kz: "Басқа қызметтер" },
];

const services: { id: string; category: Exclude<Category, "all">; ru: string; kz: string }[] = [
  { id: "echo", category: "cardiology", ru: "ЭхоКГ", kz: "ЭхоКГ" },
  { id: "ecg", category: "cardiology", ru: "ЭКГ с расшифровкой", kz: "ЭКГ талдамасымен" },
  { id: "cardiology-consult", category: "cardiology", ru: "Консультация кардиолога", kz: "Кардиолог консультациясы" },
  { id: "abdomen-kidneys", category: "ultrasound", ru: "УЗИ органов брюшной полости и почек", kz: "Құрсақ қуысы ағзалары мен бүйрек УДЗ" },
  { id: "abdomen", category: "ultrasound", ru: "УЗИ органов брюшной полости", kz: "Құрсақ қуысы ағзаларының УДЗ" },
  { id: "kidneys", category: "ultrasound", ru: "УЗИ почек", kz: "Бүйрек УДЗ" },
  { id: "thyroid", category: "ultrasound", ru: "УЗИ щитовидной железы", kz: "Қалқанша безінің УДЗ" },
  { id: "prostate", category: "ultrasound", ru: "УЗИ простаты", kz: "Қуықасты безінің УДЗ" },
  { id: "scrotum", category: "ultrasound", ru: "УЗИ мошонки", kz: "Ұма УДЗ" },
  { id: "pleura", category: "ultrasound", ru: "УЗИ плевры", kz: "Плевра УДЗ" },
  { id: "bladder", category: "ultrasound", ru: "УЗИ мочевого пузыря", kz: "Несеп қуығының УДЗ" },
  { id: "neck-vessels", category: "doppler", ru: "УЗДГ сосудов шеи", kz: "Мойын тамырларының УДЗГ" },
  { id: "arm-arteries", category: "doppler", ru: "УЗДГ артерий верхних конечностей", kz: "Жоғарғы аяқ артерияларының УДЗГ" },
  { id: "arm-veins", category: "doppler", ru: "УЗДГ вен верхних конечностей", kz: "Жоғарғы аяқ веналарының УДЗГ" },
  { id: "leg-arteries", category: "doppler", ru: "УЗДГ артерий нижних конечностей", kz: "Төменгі аяқ артерияларының УДЗГ" },
  { id: "leg-veins", category: "doppler", ru: "УЗДГ вен нижних конечностей", kz: "Төменгі аяқ веналарының УДЗГ" },
  { id: "kidney-vessels", category: "doppler", ru: "УЗДГ сосудов почек", kz: "Бүйрек тамырларының УДЗГ" },
  { id: "liver-vessels", category: "doppler", ru: "УЗДГ сосудов печени", kz: "Бауыр тамырларының УДЗГ" },
  { id: "scrotum-vessels", category: "doppler", ru: "УЗДГ сосудов мошонки", kz: "Ұма тамырларының УДЗГ" },
  { id: "brain-vessels", category: "doppler", ru: "УЗДГ сосудов головного мозга (ТКДС)", kz: "Ми тамырларының УДЗГ (ТКДС)" },
  { id: "penile-vessels", category: "doppler", ru: "УЗДГ сосудов полового члена", kz: "Жыныс мүшесі тамырларының УДЗГ" },
  { id: "acupuncture", category: "other", ru: "Иглорефлексотерапия", kz: "Ине рефлексотерапиясы" },
];

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("ru");
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState<Category>("all");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [formError, setFormError] = useState("");
  const [servicesOpen, setServicesOpen] = useState(false);
  const [reviewIndex, setReviewIndex] = useState(0);
  const t = copy[lang];
  const navTargets = ["home", "services", "specialist", "certificates", "visit", "reviews", "contacts"];

  function toggleService(id: string) {
    setSelectedIds((current) => current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id]);
    setFormError("");
  }

  return (
    <main>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#dceaf1] bg-white/95 text-[#20384a] backdrop-blur-xl">
        <div className="container flex h-[74px] items-center justify-between">
          <a href="#home" className="flex items-center gap-3 text-[#20384a] no-underline" aria-label="UZI Express Clinic">
            <span className="leading-none">
              <b className="block text-[20px] leading-[18px] tracking-[.06em]">UZI EXPRESS</b>
              <small className="mt-1 block text-[10px] leading-none tracking-[.28em] text-[#69a7c8]">Clinic</small>
            </span>
          </a>
          <nav className="hidden items-center gap-5 xl:flex">
            {t.nav.map((item, index) => (
              <a key={item} href={`#${navTargets[index]}`} className="text-[13px] font-semibold text-[#5d707c] no-underline transition hover:text-[#4e96b9]">{item}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setLang(lang === "ru" ? "kz" : "ru")} className="rounded-lg border border-[#d3e7ef] px-3 py-2 text-xs font-bold text-[#4d8aa8]">
              {lang === "ru" ? "KZ" : "RU"}
            </button>
            <button type="button" aria-label="Меню" onClick={() => setMenuOpen(!menuOpen)} className="grid h-10 w-10 place-items-center text-[#20384a] xl:hidden">
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="grid border-t border-[#dceaf1] bg-white px-4 py-3 xl:hidden">
            {t.nav.map((item, index) => (
              <a key={item} href={`#${navTargets[index]}`} onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-3 text-sm font-semibold text-[#20384a] no-underline">{item}</a>
            ))}
          </nav>
        )}
      </header>

      <section id="home" className="relative overflow-hidden bg-[#edf7fb] pt-[74px]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_32%,rgba(169,215,235,.72),transparent_28%),radial-gradient(circle_at_8%_88%,rgba(216,239,247,.9),transparent_32%)]" />
        <div className="container relative grid min-h-[650px] items-center gap-8 py-12 md:min-h-[620px] md:py-14 lg:grid-cols-[1fr_1.12fr] lg:max-w-[1180px]">
          <div className="reveal hero-copy max-w-[680px]">
            <span className="inline-flex items-center rounded-full border border-[#d0e7f1] bg-white/80 px-4 py-2 text-xs font-bold text-[#578da6]">
              {lang === "ru" ? "ДИАГНОСТИКА УДОБНО РЯДОМ ИЛИ НА ДОМУ" : "ЖАҚЫНДА НЕМЕСЕ ҮЙДЕ ДИАГНОСТИКА"}
            </span>
            <h1 className="mt-7 text-[clamp(44px,7vw,78px)] font-semibold leading-[1.02] tracking-[-.035em] text-[#20384a]">
              {t.hero}<br /><span className="text-[#5e9dbc] italic">{t.heroLead}</span>
            </h1>
            <p className="mt-6 max-w-[600px] text-lg leading-8 text-[#607581]">{t.sub}</p>
            <div className="hero-actions mt-8 flex flex-wrap gap-3">
              <a href="#contacts" className="btn btn-primary">{t.primary}<ArrowRight size={18} /></a>
              <a href="#services" className="btn btn-white">{t.secondary}</a>
            </div>
          </div>
          <div className="relative hidden min-h-[520px] items-end justify-center md:flex lg:flex">
            <div className="absolute -right-28 bottom-2 h-[500px] w-[590px]">
              <Image src="/images/hero-family-selected-v3.png" alt="Профессиональное УЗИ для семьи" fill sizes="590px" className="object-contain object-bottom drop-shadow-[0_18px_28px_rgba(80,145,180,.10)]" priority />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#e1edf2] bg-white py-7">
        <div className="container grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3 md:grid-cols-5">
          {[
            [Home, lang === "ru" ? "Выезд на дом" : "Үйге келу"],
            [Stethoscope, lang === "ru" ? "Современная диагностика" : "Заманауи диагностика"],
            [HeartPulse, lang === "ru" ? "Индивидуальный подход" : "Жекелей тәсіл"],
            [Phone, lang === "ru" ? "Прямой контакт" : "Тікелей байланыс"],
            [MessageCircle, "WhatsApp"],
          ].map(([Icon, label]) => (
            <div key={label as string} className="min-h-[42px] flex items-center gap-3 border-[#e5eff3] px-1 md:border-r md:px-3 md:last:border-r-0">
              <Icon size={21} className="shrink-0 text-[#69a8c8]" /><span className="text-sm font-bold">{label as string}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="section bg-[#f7fbfd]">
        <div className="container">
          <div className="eyebrow">{lang === "ru" ? "НАШИ УСЛУГИ" : "БІЗДІҢ ҚЫЗМЕТТЕР"}</div>
          <button
            type="button"
            onClick={() => setServicesOpen((open) => !open)}
            aria-expanded={servicesOpen}
            className="mt-4 flex w-full items-center justify-between rounded-[20px] border border-[#d4e7ef] bg-white px-5 py-5 text-left text-[#354f5e] shadow-[0_10px_30px_rgba(80,145,180,.06)]"
          >
            <span>
              <b className="block text-xl sm:text-2xl">{lang === "ru" ? "Посмотреть все услуги" : "Барлық қызметтерді көру"}</b>
              <small className="mt-1 block text-sm font-normal text-[#71848f]">{lang === "ru" ? "Выберите одну или несколько услуг" : "Бір немесе бірнеше қызметті таңдаңыз"}</small>
            </span>
            <ChevronDown size={22} className={`shrink-0 text-[#69a8c8] transition duration-300 ${servicesOpen ? "rotate-180" : ""}`} />
          </button>
          {servicesOpen && (
            <div className="mt-4 rounded-[22px] border border-[#d9eaf1] bg-white p-4 sm:p-5">
              <div className="mb-5 flex flex-wrap gap-2">
                {categories.map((item) => (
                  <button type="button" key={item.id} onClick={() => setCategory(item.id)} className={`rounded-full px-4 py-2.5 text-sm font-bold transition ${category === item.id ? "bg-[#67aaca] text-white shadow-sm" : "border border-[#d4e7ef] bg-white text-[#4e6876] hover:border-[#9dcbe0]"}`}>
                    {item[lang]}
                  </button>
                ))}
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {services.filter((item) => category === "all" || item.category === category).map((item) => {
                  const active = selectedIds.includes(item.id);
                  return (
                    <label key={item.id} className={`service-card flex cursor-pointer items-center gap-4 rounded-2xl border p-4 ${active ? "border-[#79b7d2] bg-[#edf7fb]" : "border-[#ddeaf0] bg-white"}`}>
                      <input type="checkbox" checked={active} onChange={() => toggleService(item.id)} className="h-5 w-5 accent-[#67aaca]" />
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#edf7fb] text-[#69a8c8]"><Stethoscope size={18} /></span>
                      <span className="font-bold leading-6 text-[#354f5e]">{item[lang]}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      <section id="specialist" className="section bg-white">
        <div className="container grid items-center gap-12 lg:grid-cols-[.78fr_1.22fr]">
          <div className="mx-auto aspect-square w-full max-w-[410px] overflow-hidden rounded-full border-[10px] border-[#edf7fb] bg-[#dceff7] shadow-[0_20px_50px_rgba(80,145,180,.14)]">
            <Image src="/images/specialist-new.png" alt="Бейсенбиев Нурлан Амантайевич" width={820} height={820} className="h-full w-full object-cover" />
          </div>
          <div>
            <div className="eyebrow">{lang === "ru" ? "О СПЕЦИАЛИСТЕ" : "МАМАН ТУРАЛЫ"}</div>
            <h2 className="section-title">{lang === "ru" ? "Бейсенбиев Нурлан Амантайевич" : "Бейсенбиев Нұрлан Амантайұлы"}</h2>
            <p className="text-xl font-bold text-[#5e9dbc]">{lang === "ru" ? "Кардиолог высшей категории" : "Жоғары санатты кардиолог"}</p>
            <p className="section-copy mt-5">
              {lang === "ru"
                ? "Опыт работы — 25 лет. Специализация: кардиология, функциональная диагностика и иглорефлексотерапия. Приём возможен очно или онлайн."
                : "Жұмыс тәжірибесі — 25 жыл. Мамандығы: кардиология, функционалдық диагностика және ине рефлексотерапиясы. Қабылдау офлайн немесе онлайн болуы мүмкін."}
            </p>
            <div className="mt-7 grid grid-cols-2 gap-3">
              {[
                [lang === "ru" ? "Опыт" : "Тәжірибе", lang === "ru" ? "25 лет" : "25 жыл"],
                [lang === "ru" ? "Специализация" : "Мамандығы", lang === "ru" ? "Кардиология" : "Кардиология"],
                [lang === "ru" ? "Дополнительно" : "Қосымша", lang === "ru" ? "Функциональная диагностика" : "Функционалдық диагностика"],
                [lang === "ru" ? "Приём" : "Қабылдау", "Онлайн / Офлайн"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-[#dfeaf0] p-4"><small className="text-xs font-bold uppercase text-[#78aeca]">{label}</small><b className="mt-2 block text-sm text-[#354f5e]">{value}</b></div>
              ))}
            </div>
            <a href="https://www.instagram.com/uzi_express_nurlan/" target="_blank" rel="noreferrer" className="btn btn-primary mt-7"><Camera size={18} />@uzi_express_nurlan</a>
          </div>
        </div>
      </section>

      <section id="certificates" className="section bg-[#f7fbfd]">
        <div className="container">
          <div className="eyebrow">{lang === "ru" ? "ДОКУМЕНТЫ" : "ҚҰЖАТТАР"}</div>
          <h2 className="section-title">{lang === "ru" ? "Дипломы и сертификаты" : "Дипломдар және сертификаттар"}</h2>
          <div className="mx-auto mt-8 grid max-w-[820px] gap-5 sm:grid-cols-2">
            {[1, 2].map((item) => (
              <article key={item} className="overflow-hidden rounded-[24px] border border-[#d9eaf1] bg-white p-3 shadow-[0_14px_36px_rgba(80,145,180,.08)]">
                <div className="overflow-hidden rounded-[18px] bg-[#f5fafc]">
                  <Image src={`/images/certificate-${item}.png`} alt={`${lang === "ru" ? "Документ специалиста" : "Маман құжаты"} ${item}`} width={768} height={1024} className="h-auto w-full object-contain" />
                </div>
                <p className="px-2 pb-2 pt-4 text-center text-sm font-bold text-[#4e6876]">
                  {item === 1
                    ? (lang === "ru" ? "Сертификат по ультразвуковой диагностике" : "Ультрадыбыстық диагностика сертификаты")
                    : (lang === "ru" ? "Сертификат по функциональной диагностике" : "Функционалдық диагностика сертификаты")}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="visit" className="section bg-white">
        <div className="container">
          <div>
            <div className="eyebrow">{lang === "ru" ? "ПРИЙТИ В КЛИНИКУ" : "КЛИНКАНА КЕЛУ"}</div>
            <h2 className="section-title">UZI Express Clinic</h2>
            <p className="section-copy">{lang === "ru" ? "Приезжайте в нашу клинику и получите услуги выгоднее. Уточните удобное время и условия в WhatsApp." : "Біздің клиникаға келіп, қызметтерді тиімді бағада алыңыз. Ыңғайлы уақыт пен шарттарды WhatsApp арқылы нақтылаңыз."}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="https://2gis.kz/astana/geo/70000001120357931" target="_blank" rel="noreferrer" className="btn btn-primary"><MapPin size={18} />2ГИС</a>
              <a href="#contacts" className="btn btn-white">{lang === "ru" ? "Связаться" : "Байланысу"}</a>
            </div>
            <p className="mt-5 text-sm font-bold text-[#69a7c8]">{lang === "ru" ? "Город: Астана" : "Қала: Астана"}</p>
          </div>
        </div>
      </section>

      <section id="reviews" className="section bg-[#eef7fb]">
        <div className="container">
          <div className="eyebrow">{lang === "ru" ? "ОТКЛИКИ" : "ПІКІРЛЕР"}</div>
          <div className="flex items-end justify-between gap-4">
            <h2 className="section-title mb-0">{lang === "ru" ? "Отзывы пациентов" : "Пациенттердің пікірлері"}</h2>
            <div className="mb-5 flex shrink-0 gap-2">
              <button type="button" aria-label="Предыдущий отзыв" onClick={() => setReviewIndex((current) => (current - 1 + 7) % 7)} className="grid h-11 w-11 place-items-center rounded-full border border-[#d2e5ed] bg-white text-[#4e6876] transition hover:border-[#93c3d7]"><ChevronLeft size={19} /></button>
              <button type="button" aria-label="Следующий отзыв" onClick={() => setReviewIndex((current) => (current + 1) % 7)} className="grid h-11 w-11 place-items-center rounded-full border border-[#d2e5ed] bg-white text-[#4e6876] transition hover:border-[#93c3d7]"><ChevronRight size={19} /></button>
            </div>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { name: "Жибек Исахова", text: "Нурлан Амантаевичтің жүрегіне үміт сыйлап, ұмірге араша болып енбейтін дәрігер. Жүрекке шипа, жанға жылы сыйластайтын абырой." },
              { name: "Гульжан", text: "Огромная благодарность Нурлану Амантаевичу за профессионализм, внимательность и душевное отношение! Очень грамотный и чуткий врач." },
              { name: "Гульбану Гульбану", text: "Очень грамотный специалист Нурлан Амантаевич. Всё понятно объяснил, дал рекомендации и помог решить вопрос. Рекомендую!" },
              { name: "Ерали", text: "Нуркен супер кардиолог тек алға!!!" },
              { name: "Ербол Зейдуллаев", text: "Отличный врач! Опытный специалист!" },
              { name: "А К", text: "Кардиолог Нурлан Амантаевич өте білекті дәрігер." },
              { name: "Шалхар Даулетияров", text: "Нұреке үлкен рахмет, өте ыстық маман екенсіз!" },
            ].slice(reviewIndex).concat([
              { name: "Жибек Исахова", text: "Нурлан Амантаевичтің жүрегіне үміт сыйлап, ұмірге араша болып енбейтін дәрігер." },
              { name: "Гульжан", text: "Огромная благодарность Нурлану Амантаевичу за профессионализм, внимательность и душевное отношение!" },
            ]).slice(0, 3).map((item) => (
              <article key={`${reviewIndex}-${item.name}`} className="min-h-[210px] rounded-[22px] border border-[#dceaf1] bg-white p-6 shadow-[0_12px_35px_rgba(80,145,180,.07)]">
                <div className="text-[#71b3d3]">★★★★★</div>
                <p className="mt-4 text-sm leading-7 text-[#71848f]">{item.text}</p>
                <b className="mt-5 block text-sm text-[#354f5e]">{item.name}</b>
              </article>
            ))}
          </div>
          <a href="https://www.instagram.com/uzi_express_nurlan/" target="_blank" rel="noreferrer" className="btn btn-primary mt-7"><Camera size={18} />{lang === "ru" ? "Смотреть отзывы в Instagram" : "Instagram-та пікірлерді көру"}</a>
        </div>
      </section>

      <section id="contacts" className="section bg-white">
        <div className="container grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <div className="eyebrow">{lang === "ru" ? "КОНТАКТЫ" : "БАЙЛАНЫС"}</div>
            <h2 className="section-title">{lang === "ru" ? "Свяжитесь удобным способом" : "Өзіңізге ыңғайлы жолмен байланысыңыз"}</h2>
            <div className="mt-7 grid gap-3">
              <div className="contact-link"><MapPin size={20} /><span><small>{lang === "ru" ? "Город" : "Қала"}</small><b>{lang === "ru" ? "Астана" : "Астана"}</b></span></div>
              <a href="tel:+77027735567" className="contact-link"><Phone size={20} /><span><small>{lang === "ru" ? "Позвонить" : "Қоңырау шалу"}</small><b>+7 702 773 55 67</b></span></a>
              <a href="https://wa.me/77027735567" target="_blank" rel="noreferrer" className="contact-link"><MessageCircle size={20} /><span><small>WhatsApp</small><b>{lang === "ru" ? "Открыть чат" : "Чатты ашу"}</b></span></a>
              <a href="https://www.instagram.com/uzi_express_nurlan/" target="_blank" rel="noreferrer" className="contact-link"><Camera size={20} /><span><small>Instagram</small><b>@uzi_express_nurlan</b></span></a>
            </div>
          </div>
          <div className="rounded-[28px] border border-[#d7eaf2] bg-[#edf7fb] p-6 sm:p-8">
            <h3 className="text-2xl font-bold text-[#354f5e]">{lang === "ru" ? "Написать в WhatsApp" : "WhatsApp-қа жазу"}</h3>
            <form className="mt-6 grid gap-4" onSubmit={(event) => {
              event.preventDefault();
              if (selectedIds.length === 0) {
                setFormError(lang === "ru" ? "Выберите хотя бы одну услугу." : "Кемінде бір қызметті таңдаңыз.");
                return;
              }
              const form = new FormData(event.currentTarget);
              const name = String(form.get("name") || "").trim();
              const phone = String(form.get("phone") || "").trim();
              const format = String(form.get("format") || "");
              const validName = /^[^\d]{2,80}$/u.test(name);
              const digits = phone.replace(/\D/g, "");
              const validPhone = (digits.length === 11 && digits.startsWith("7")) || (digits.length === 10 && digits.startsWith("7"));
              if (!validName) {
                setFormError(lang === "ru" ? "Введите корректное имя без цифр." : "Атына цифрсыз дұрыс ат жазыңыз.");
                return;
              }
              if (!validPhone) {
                setFormError(lang === "ru" ? "Введите номер Казахстана в формате +7 777 123 45 67." : "Қазақстан нөмірін +7 777 123 45 67 форматында енгізіңіз.");
                return;
              }
              const selectedNames = selectedIds.map((id) => services.find((item) => item.id === id)?.[lang]).filter(Boolean);
              const message = [
                lang === "ru" ? "Здравствуйте, я пишу по поводу услуг." : "Сәлеметсіз бе, қызметтер бойынша жазып тұрмын.",
                "",
                `${lang === "ru" ? "Услуги" : "Қызметтер"}:`,
                ...selectedNames.map((name) => `- ${name}`),
                `${lang === "ru" ? "Формат" : "Формат"}: ${format}`,
                `${lang === "ru" ? "Имя" : "Аты"}: ${name}`,
                `${lang === "ru" ? "Телефон" : "Телефон"}: ${phone}`,
              ].join("\n");
              window.open(`https://wa.me/77027735567?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
            }}>
              <div>
                <label className="mb-2 block text-xs font-bold text-[#4e6876]">{lang === "ru" ? "Выбранные услуги" : "Таңдалған қызметтер"}</label>
                <div className="grid max-h-[210px] gap-2 overflow-y-auto rounded-2xl border border-[#d3e5ed] bg-white p-3">
                  {services.map((item) => (
                    <label key={item.id} className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 text-sm text-[#4e6876] hover:bg-[#f1f8fb]">
                      <input type="checkbox" checked={selectedIds.includes(item.id)} onChange={() => toggleService(item.id)} className="h-4 w-4 accent-[#67aaca]" />
                      {item[lang]}
                    </label>
                  ))}
                </div>
              </div>
              {formError && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{formError}</p>}
              <select name="format" required className="form-control">
                <option value="">{lang === "ru" ? "Выберите формат" : "Форматты таңдаңыз"}</option>
                <option>{lang === "ru" ? "Выезд на дом" : "Үйге келу"}</option>
                <option>{lang === "ru" ? "Прийти в клинику" : "Клиникаға келу"}</option>
              </select>
              <input name="name" required minLength={2} maxLength={80} pattern="[^0-9]*" placeholder={lang === "ru" ? "Имя" : "Аты"} className="form-control" />
              <input name="phone" required type="tel" inputMode="tel" minLength={10} maxLength={18} pattern="(?:\\+?7|8)[0-9 ()-]{9,17}" placeholder={lang === "ru" ? "+7 777 123 45 67" : "+7 777 123 45 67"} className="form-control" />
              <button type="submit" className="btn btn-primary">{lang === "ru" ? "Написать в WhatsApp" : "WhatsApp-қа жазу"}<ArrowRight size={18} /></button>
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#dfeaf0] bg-[#f7fbfd] py-7">
        <div className="container flex flex-col items-center justify-between gap-3 text-xs text-[#71848f] sm:flex-row">
          <b className="text-[#4e6876]">UZI EXPRESS CLINIC</b><span>© 2026. Все права защищены.</span>
        </div>
      </footer>

      <a href="https://wa.me/77027735567" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#67aaca] text-white shadow-[0_12px_30px_rgba(80,145,180,.32)]"><MessageCircle size={24} /></a>
      <button type="button" aria-label={lang === "ru" ? "Наверх" : "Жоғары"} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="fixed bottom-20 right-5 z-40 grid h-12 w-12 place-items-center rounded-full border border-[#d6e7ef] bg-white text-[#4e6876] shadow-[0_10px_25px_rgba(80,145,180,.16)]">
        <ArrowUp size={20} />
      </button>
    </main>
  );
}
