import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

type BookingPayload = {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  address: string;
  comment?: string;
};

function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

export async function POST(request: NextRequest) {
  let payload: BookingPayload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const required: (keyof BookingPayload)[] = ["name", "phone", "service", "date", "time", "address"];
  if (required.some((key) => !payload[key]?.trim())) {
    return NextResponse.json({ error: "Required fields are missing" }, { status: 400 });
  }
  if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(payload.date) || !/^\\d{2}:\\d{2}$/.test(payload.time)) {
    return NextResponse.json({ error: "Invalid date or time" }, { status: 400 });
  }

  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({
      ok: true,
      demo: true,
      message: "Заявка принята в демонстрационном режиме",
    });
  }

  const { data: conflicts, error: conflictError } = await supabase
    .from("bookings")
    .select("id")
    .eq("date", payload.date)
    .eq("time", payload.time)
    .neq("status", "cancelled");

  if (conflictError) {
    return NextResponse.json({ error: "Unable to check availability" }, { status: 500 });
  }
  if (conflicts && conflicts.length > 0) {
    return NextResponse.json({ error: "This time slot is already occupied" }, { status: 409 });
  }

  const { error } = await supabase.from("bookings").insert({
    name: payload.name.trim(),
    phone: payload.phone.trim(),
    service: payload.service,
    date: payload.date,
    time: payload.time,
    address: payload.address.trim(),
    comment: payload.comment?.trim() || null,
    status: "new",
  });

  if (error) {
    return NextResponse.json({ error: "Unable to save booking" }, { status: 500 });
  }
  return NextResponse.json({ ok: true, message: "Booking received" });
}
