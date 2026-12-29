import { useState, useEffect } from "react";
import {
  Search,
  ExternalLink,
  ChevronDown,
  Check,
  Sparkles,
} from "lucide-react";

function getStageInfo(status) {
  switch (status) {
    case "selesai & live":
      return {
        step: 4,
        pct: 100,
        label: "Selesai & Live",
        badge: "bg-[#dcfce7] text-[#166534] border-[#86efac]",
        bar: "bg-emerald-400",
      };
    case "revisi & testing":
      return {
        step: 3,
        pct: 80,
        label: "Lagi Dicek",
        badge: "bg-lilac text-[#5b21b6] border-purple-200",
        bar: "bg-gradient-to-r from-pinkbrand to-purple-400",
      };
    case "desain & coding":
      return {
        step: 2,
        pct: 55,
        label: "Lagi Dibikin",
        badge: "bg-sky text-[#1e5b82] border-sky",
        bar: "bg-gradient-to-r from-pinkbrand to-sky-400",
      };
    case "dibatalkan":
      return {
        step: 0,
        pct: 0,
        label: "Dibatalkan",
        badge: "bg-rose-100 text-rose-700 border-rose-200",
        bar: "bg-rose-300",
      };
    default:
      return {
        step: 1,
        pct: 25,
        label: "Menunggu Brief",
        badge: "bg-butter text-ink border-amber-200",
        bar: "bg-amber-300",
      };
  }
}

const SIMPLE_STEPS = ["Brief", "Dibikin", "Dicek", "Jadi!"];

export default function OrderTracker({ orders, trackedOrderId, onTrackChange }) {
  const [search, setSearch] = useState("");
  const [openId, setOpenId] = useState(trackedOrderId || (orders[0]?.id ?? ""));

  useEffect(() => {
    if (trackedOrderId) setOpenId(trackedOrderId);
  }, [trackedOrderId]);

  const filtered = orders.filter((o) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      o.buyer.toLowerCase().includes(q) ||
      o.id.toLowerCase().includes(q) ||
      o.items.toLowerCase().includes(q)
    );
  });

  return (
    <section id="trackOrder" className="py-2" aria-label="Track proses website buyer">
      {/* Simple Header */}
      <div className="text-center mb-5">
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
          cek progres web kamu~
        </h2>
        <p className="text-xs sm:text-sm font-semibold text-inksoft mt-1">
          tinggal klik namamu di bawah untuk lihat progres &amp; buka link webnya
        </p>
      </div>

      {/* Single Clean Search Box */}
      <div className="relative max-w-[480px] mx-auto mb-5">
        <Search className="w-4 h-4 text-inksoft absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="cari namamu… (misal: miwa, cici, ane, bebew)"
          aria-label="Cari nama atau kode order"
          className="w-full h-11 bg-white border-2 border-line rounded-full pl-11 pr-4 text-sm font-semibold text-ink placeholder:text-inksoft/60 focus:border-pinkdeep outline-none shadow-sm transition"
        />
      </div>

      {/* Clean Accordion List */}
      <div className="space-y-3 max-w-[640px] mx-auto">
        {!filtered.length ? (
          <div className="text-center py-8 px-4 bg-white border-2 border-dashed border-line rounded-3xl text-xs sm:text-sm font-semibold text-inksoft">
            namanya belum ketemu~ coba cek lagi ya
          </div>
        ) : (
          filtered.map((o) => {
            const info = getStageInfo(o.status);
            const isOpen = openId === o.id;
            const titleShort = o.items.split("—")[0].trim();

            return (
              <div
                key={o.id}
                className={`bg-white rounded-3xl border-2 transition-all overflow-hidden ${
                  isOpen
                    ? "border-pinkdeep shadow-sticker"
                    : "border-line hover:border-pinkbrand shadow-sm"
                }`}
              >
                {/* Always-visible summary row */}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    const next = isOpen ? "" : o.id;
                    setOpenId(next);
                    if (next && onTrackChange) onTrackChange(next);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      const next = isOpen ? "" : o.id;
                      setOpenId(next);
                      if (next && onTrackChange) onTrackChange(next);
                    }
                  }}
                  className="p-4 flex items-center justify-between gap-3 cursor-pointer select-none"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-2xl bg-pinksoft border-2 border-white shadow-sm grid place-items-center font-display font-extrabold text-base text-pinkdeep flex-none">
                      {o.buyer.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-display font-extrabold text-base text-ink">
                          {o.buyer}
                        </span>
                        {o.mine && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-mint/60 text-[#166534]">
                            punyamu
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-semibold text-inksoft truncate">
                        {titleShort} · <span className="opacity-75">{o.id}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-none">
                    <span
                      className={`text-[11px] font-extrabold px-3 py-1 rounded-full border ${info.badge}`}
                    >
                      {info.label}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-inksoft transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-pinkdeep" : ""
                      }`}
                    />
                  </div>
                </div>

                {/* Expanded details right in place */}
                {isOpen && (
                  <div className="px-4 pb-4 pt-2 border-t-2 border-dashed border-line/70 bg-pinkpale/40 space-y-3.5 animate-popIn">
                    {/* Simple 4-step horizontal bar */}
                    {o.status !== "dibatalkan" && (
                      <div>
                        <div className="flex items-center justify-between text-[11px] font-bold text-inksoft mb-1.5">
                          <span>progres pengerjaan</span>
                          <span className="text-pinkdeep font-extrabold">{info.pct}%</span>
                        </div>
                        <div className="w-full h-2.5 rounded-full bg-white border border-line overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${info.bar}`}
                            style={{ width: `${info.pct}%` }}
                          />
                        </div>
                        <div className="grid grid-cols-4 gap-1 mt-2 text-center">
                          {SIMPLE_STEPS.map((label, idx) => {
                            const n = idx + 1;
                            const done = info.step >= n;
                            const current = info.step === n;
                            return (
                              <div key={label} className="flex flex-col items-center gap-1">
                                <span
                                  className={`w-5 h-5 rounded-full grid place-items-center text-[10px] font-bold border ${
                                    current
                                      ? "bg-pinkdeep text-white border-white shadow-sm scale-110"
                                      : done
                                      ? "bg-emerald-400 text-white border-white"
                                      : "bg-white text-inksoft/50 border-line"
                                  }`}
                                >
                                  {done && !current ? <Check className="w-3 h-3" /> : n}
                                </span>
                                <span
                                  className={`text-[10px] font-bold ${
                                    current
                                      ? "text-pinkdeep"
                                      : done
                                      ? "text-ink"
                                      : "text-inksoft/60"
                                  }`}
                                >
                                  {label}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Note from admin */}
                    <div className="bg-white rounded-2xl p-3 border border-line text-xs font-semibold text-inksoft flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-pinkdeep flex-none mt-0.5" />
                      <span>{o.progressNote || "lagi diproses ya~"}</span>
                    </div>

                    {/* Footer: Time + Direct Web Link */}
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-[11px] font-semibold text-inksoft">
                        update: {o.time}
                      </span>
                      {o.previewUrl && (
                        <a
                          href={
                            /^https?:\/\//i.test(o.previewUrl)
                              ? o.previewUrl
                              : `https://${o.previewUrl}`
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-pinkdeep to-pinkbrand text-white text-xs font-bold shadow-sm hover:brightness-105 transition"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          buka webnya
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
