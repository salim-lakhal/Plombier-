"use client";

import { useEffect, useState } from "react";
import { PHONE, PHONE_SMS, PHONE_TEL } from "./data";

export type Brand = { nom: string; ville: string; phone: string; tel: string; sms: string; custom: boolean };

const fallback: Brand = { nom: "", ville: "", phone: PHONE, tel: PHONE_TEL, sms: PHONE_SMS, custom: false };

function clean(v: string | null, max: number) {
  return (v ?? "").replace(/[<>]/g, "").trim().slice(0, max);
}

// Lit ?nom=...&ville=...&tel=... dans le lien pour personnaliser la page
export function useBrand(): Brand {
  const [b, setB] = useState<Brand>(fallback);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const nom = clean(q.get("nom"), 40);
    const ville = clean(q.get("ville"), 40);
    const digits = (q.get("tel") ?? "").replace(/\D/g, "");
    const local = digits.startsWith("33") && digits.length === 11 ? "0" + digits.slice(2) : digits;
    const ok = /^0[1-9]\d{8}$/.test(local);
    const next: Brand = {
      nom,
      ville,
      phone: ok ? local.replace(/(\d{2})(?=\d)/g, "$1 ") : PHONE,
      tel: ok ? "+33" + local.slice(1) : PHONE_TEL,
      sms: ok ? local : PHONE_SMS,
      custom: Boolean(nom || ville || ok),
    };
    setB(next);
    if (nom) document.title = `${nom} · Plombier${ville ? " à " + ville : ""}`;
  }, []);
  return b;
}
