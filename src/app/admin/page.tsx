"use client";

import { useEffect, useState } from "react";
import { createClient, SupabaseClient } from "@supabase/supabase-js";
import {
  CalendarDays, CheckCircle2, ChevronRight, Clock3, LayoutDashboard,
  LogOut, Menu, Settings, Users, X, XCircle,
} from "lucide-react";

type Booking = {
  id: string;
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  address: string;
  status: "new" | "confirmed" | "cancelled";
};

export default function AdminPage() {
  const [supabase, setSupabase] = useState<SupabaseClient | null>(null);
  const [authenticated, setAuthenticated] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("dashboard");
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!url || !key) return;
    const client = createClient(url, key);
    setSupabase(client);
    client.auth.getSession().then(({ data }) => setAuthenticated(Boolean(data.session)));
  }, []);

  async function login(event: React.FormEvent) {
    event.preventDefault();
    setLoginError("");
    if (!supabase) {
      setLoginError("Подключите Supabase в переменных окружения.");
      return;
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setLoginError("Неверный логин или пароль");
    else setAuthenticated(true);
  }

  async function logout() {
    await supabase?.auth.signOut();
    setAuthenticated(false);
  }

  async function loadBookings() {
    if (!supabase) return;
    const { data } = await supabase
      .from("bookings")
      .select("id,name,phone,service,date,time,address,status")
      .order("created_at", { ascending: false });
    setBookings((data || []) as Booking[]);
  }

  useEffect(() => {
    if (authenticated) loadBookings();
  }, [authenticated, supabase]);

  async function updateStatus(id: string, status: Booking["status"]) {
    if (supabase) await supabase.from("bookings").update({ status }).eq("id", id);
    setBookings((items) => items.map((item) => item.id === id ? { ...item, status } : item));
  }

  if (!authenticated) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#101820] px-5">
        <form onSubmit={login} className="w-full max-w-[420px] rounded-[26px] bg-white p-7 shadow-2xl sm:p-9">
          <div className="mb-8">
            <span className="text-xs font-black tracking-[.18em] text-[#7394ac]">UZI EXPRESS</span>
            <h1 className="mt-2 text-3xl font-bold text-[#101820]">Вход в панель</h1>
          </div>
          <label className="text-xs font-bold">Email администратора</label>
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 mb-4 h-12 w-full rounded-xl border border-[#354b60]/15 px-4 outline-none focus:border-[#7394ac]" />
          <label className="text-xs font-bold">Пароль</label>
          <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 h-12 w-full rounded-xl border border-[#354b60]/15 px-4 outline-none focus:border-[#7394ac]" />
          {loginError && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{loginError}</p>}
          <button className="mt-6 h-12 w-full rounded-xl bg-[#7394ac] text-sm font-bold text-white">Войти</button>
          <a href="/" className="mt-5 block text-center text-xs font-bold text-[#7394ac] no-underline">Вернуться на сайт</a>
        </form>
      </main>
    );
  }

  const stats = [
    ["Новые заявки", bookings.filter((b) => b.status === "new").length, Users],
    ["Подтверждено", bookings.filter((b) => b.status === "confirmed").length, CheckCircle2],
    ["Предстоящие", bookings.filter((b) => b.status !== "cancelled").length, Clock3],
    ["Отменено", bookings.filter((b) => b.status === "cancelled").length, XCircle],
  ] as const;

  return (
    <main className="min-h-screen bg-[#edf2f4]">
      <aside className={`fixed inset-y-0 left-0 z-50 w-[260px] bg-[#101820] p-5 text-white transition lg:translate-x-0 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-16 items-center justify-between px-2">
          <a href="/" className="text-sm font-black tracking-[.12em] text-white no-underline">UZI EXPRESS</a>
          <button onClick={() => setMenuOpen(false)} className="lg:hidden"><X /></button>
        </div>
        <nav className="mt-6 grid gap-2">
          {[
            ["dashboard", "Обзор", LayoutDashboard],
            ["bookings", "Заявки", CalendarDays],
            ["calendar", "Календарь", CalendarDays],
            ["content", "Контент", Settings],
            ["settings", "Настройки", Settings],
          ].map(([id, label, Icon]) => (
            <button key={id as string} onClick={() => { setActive(id as string); setMenuOpen(false); }} className={`flex h-12 items-center gap-3 rounded-xl px-4 text-sm font-bold ${active === id ? "bg-[#7394ac] text-white" : "text-white/65"}`}>
              <Icon size={18} /> {label as string}
            </button>
          ))}
        </nav>
        <button onClick={logout} className="absolute bottom-5 left-5 flex h-12 items-center gap-3 px-4 text-sm font-bold text-white/60"><LogOut size={18} /> Выйти</button>
      </aside>

      <div className="lg:pl-[260px]">
        <header className="flex h-[72px] items-center justify-between border-b border-[#354b60]/8 bg-white px-5 lg:px-8">
          <button onClick={() => setMenuOpen(true)} className="grid h-10 w-10 place-items-center rounded-lg bg-[#edf2f4] lg:hidden"><Menu size={20} /></button>
          <h1 className="text-lg font-bold capitalize">{active}</h1>
          <a href="/" className="rounded-lg border border-[#354b60]/10 px-3 py-2 text-xs font-bold text-[#354b60] no-underline">Открыть сайт</a>
        </header>

        <div className="p-5 lg:p-8">
          {active === "dashboard" && (
            <>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map(([label, value, Icon]) => (
                  <div key={label} className="rounded-2xl bg-white p-5 shadow-[0_10px_30px_rgba(16,24,32,.04)]">
                    <div className="flex items-center justify-between"><span className="text-xs font-bold text-[#74838c]">{label}</span><Icon size={19} className="text-[#7394ac]" /></div>
                    <b className="mt-5 block text-3xl">{value}</b>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-2xl bg-white p-5">
                <div className="mb-5 flex items-center justify-between"><h2 className="font-bold">Последние заявки</h2><button onClick={() => setActive("bookings")} className="flex items-center text-xs font-bold text-[#7394ac]">Все заявки <ChevronRight size={14} /></button></div>
                {bookings.length === 0 ? (
                  <div className="grid min-h-48 place-items-center rounded-xl border border-dashed border-[#354b60]/15 text-sm text-[#87949b]">Новых заявок пока нет</div>
                ) : <BookingTable bookings={bookings.slice(0, 5)} onStatus={updateStatus} />}
              </div>
            </>
          )}

          {active === "bookings" && (
            <div className="rounded-2xl bg-white p-5">
              <h2 className="mb-5 font-bold">Управление заявками</h2>
              {bookings.length === 0 ? <div className="grid min-h-64 place-items-center text-sm text-[#87949b]">Заявок нет</div> : <BookingTable bookings={bookings} onStatus={updateStatus} />}
            </div>
          )}

          {active === "calendar" && <CalendarManager supabase={supabase} />}

          {(active === "content" || active === "settings") && (
            <div className="grid gap-5 lg:grid-cols-2">
              <section className="rounded-2xl bg-white p-5">
                <h2 className="mb-5 font-bold">{active === "content" ? "Контент сайта" : "Настройки"}</h2>
                <div className="grid gap-4">
                  <AdminField label="Имя специалиста" defaultValue="Не заполнено" />
                  <AdminField label="Номер телефона" defaultValue="+7 702 773 55 67" />
                  <AdminField label="Instagram" defaultValue="https://www.instagram.com/uzi_express_nurlan/" />
                  <AdminField label="Gmail" defaultValue="" />
                  <AdminField label="Город обслуживания" defaultValue="" />
                  <button className="h-11 rounded-xl bg-[#7394ac] text-sm font-bold text-white">Сохранить</button>
                </div>
              </section>
              <section className="rounded-2xl bg-white p-5">
                <h2 className="mb-5 font-bold">Добавить услугу</h2>
                <div className="grid gap-4">
                  <AdminField label="Название услуги RU" />
                  <AdminField label="Название услуги KZ" />
                  <label className="text-xs font-bold">Описание RU</label>
                  <textarea rows={4} className="rounded-xl border border-[#354b60]/12 px-3 py-3" />
                  <button className="h-11 rounded-xl border border-[#7394ac] text-sm font-bold text-[#7394ac]">Добавить услугу</button>
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

function BookingTable({ bookings, onStatus }: { bookings: Booking[]; onStatus: (id: string, status: Booking["status"]) => void }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead className="border-b border-[#354b60]/8 text-xs text-[#7b8992]">
          <tr><th className="p-3">Клиент</th><th>Услуга</th><th>Дата / время</th><th>Статус</th><th>Действия</th></tr>
        </thead>
        <tbody>
          {bookings.map((booking) => (
            <tr key={booking.id} className="border-b border-[#354b60]/6">
              <td className="p-3"><b>{booking.name}</b><small className="block text-[#87949b]">{booking.phone}</small></td>
              <td>{booking.service}</td>
              <td>{booking.date} · {booking.time}</td>
              <td><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${booking.status === "confirmed" ? "bg-green-50 text-green-700" : booking.status === "cancelled" ? "bg-red-50 text-red-700" : "bg-blue-50 text-[#7394ac]"}`}>{booking.status}</span></td>
              <td>
                <div className="flex gap-2">
                  <button onClick={() => onStatus(booking.id, "confirmed")} className="rounded-lg bg-green-50 px-3 py-2 text-xs font-bold text-green-700">Подтвердить</button>
                  <button onClick={() => onStatus(booking.id, "cancelled")} className="rounded-lg bg-red-50 px-3 py-2 text-xs font-bold text-red-700">Отменить</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AdminField({ label, defaultValue = "" }: { label: string; defaultValue?: string }) {
  return (
    <div>
      <label className="text-xs font-bold">{label}</label>
      <input defaultValue={defaultValue} className="mt-2 h-11 w-full rounded-xl border border-[#354b60]/12 px-3" />
    </div>
  );
}

function CalendarManager({ supabase }: { supabase: SupabaseClient | null }) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("09:00");
  const [message, setMessage] = useState("");

  async function blockTime() {
    if (!date) return;
    if (supabase) {
      const { error } = await supabase.from("schedule_blocks").insert({ date, time, reason: "Admin blocked" });
      setMessage(error ? "Не удалось заблокировать время" : "Время заблокировано");
    } else {
      setMessage("Подключите Supabase для сохранения расписания");
    }
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[.7fr_1.3fr]">
      <section className="rounded-2xl bg-white p-5">
        <h2 className="mb-5 font-bold">Блокировка времени</h2>
        <label className="text-xs font-bold">Дата</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-2 mb-4 h-11 w-full rounded-xl border border-[#354b60]/12 px-3" />
        <label className="text-xs font-bold">Время</label>
        <select value={time} onChange={(e) => setTime(e.target.value)} className="mt-2 h-11 w-full rounded-xl border border-[#354b60]/12 px-3">
          {["09:00","10:30","12:00","13:30","15:00","16:30","18:00"].map((t) => <option key={t}>{t}</option>)}
        </select>
        <button onClick={blockTime} className="mt-5 h-11 w-full rounded-xl bg-[#7394ac] text-sm font-bold text-white">Заблокировать</button>
        {message && <p className="mt-4 text-sm text-[#7394ac]">{message}</p>}
      </section>
      <section className="grid min-h-[420px] place-items-center rounded-2xl border border-dashed border-[#354b60]/15 bg-white text-sm text-[#87949b]">
        Календарь расписания
      </section>
    </div>
  );
}
