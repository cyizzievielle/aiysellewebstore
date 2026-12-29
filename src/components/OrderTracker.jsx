import { useState, useEffect } from "react";
import {
  Search,
  Activity,
  Check,
  FileText,
  Code2,
  Sparkles,
  Rocket,
  ExternalLink,
  MessageSquare,
  Clock,
  ArrowUpRight,
  XCircle,
  CheckCircle2,
  CircleDashed,
} from "lucide-react";
import { burstHearts } from "../utils/particles";
import CustomEmoji from "./CustomEmoji";

function statusBadgeClass(status) {
  if (status === "desain & coding") return "bg-blue-50 text-blue-600 border-blue-200";
  if (status === "revisi & testing") return "bg-violet-50 text-violet-600 border-violet-200";
  if (status === "selesai & live") return "bg-emerald-50 text-emerald-600 border-emerald-200";
  if (status === "dibatalkan") return "bg-rose-50 text-rose-600 border-rose-200";
  return "bg-amber-50 text-amber-700 border-amber-200";
}

function getProgressMeta(status) {
  if (status === "selesai & live") return { step: 4, pct: 100 };
  if (status === "revisi & testing") return { step: 3, pct: 80 };
  if (status === "desain & coding") return { step: 2, pct: 55 };
  if (status === "dibatalkan") return { step: 0, pct: 100 };
  return { step: 1, pct: 25 };
}

export default function OrderTracker({ orders, trackedOrderId, onTrackChange }) {
  const [inputVal, setInputVal] = useState(trackedOrderId || "");
  const [statusFilter, setStatusFilter] = useState("semua");
  const [showAllQueue, setShowAllQueue] = useState(false);

  useEffect(() => {
    setInputVal(trackedOrderId || "");
  }, [trackedOrderId]);

  const q = String(trackedOrderId || "").trim().toLowerCase();
  const found = q
    ? orders.find(
        (o) => o.id.toLowerCase() === q || o.buyer.toLowerCase().includes(q)
      )
    : null;

  const { step, pct } = found ? getProgressMeta(found.status) : { step: 0, pct: 0 };

  const stepsMeta = [
    { n: 1, Icon: FileText, title: "brief & dp", sub: "obrolin konsep & warna" },
    { n: 2, Icon: Code2, title: "desain & coding", sub: "bikin tampilan & animasi" },
    { n: 3, Icon: Sparkles, title: "revisi & test", sub: "cek rapi di hp & laptop" },
    { n: 4, Icon: Rocket, title: "jadi & live!", sub: "siap dipakai jualan~" },
  ];

  const deliverables = [
    { label: "brief, konsep & warna pastel", doneAt: 1 },
    { label: "tampilan rapi di hp & laptop", doneAt: 2 },
    { label: "animasi gemes & uji coba", doneAt: 3 },
    { label: "deploy live & free revisi", doneAt: 4 },
  ];

  const liveCount = orders.filter((o) => o.status === "selesai & live").length;
  const activeCount = orders.filter(
    (o) => o.status !== "selesai & live" && o.status !== "dibatalkan"
  ).length;
  const mineOrders = orders.filter((o) => o.mine);

  const filteredQueue = orders.filter((o) => {
    if (statusFilter !== "semua" && o.status !== statusFilter) return false;
    const term = inputVal.trim().toLowerCase();
    if (term) {
      return (
        o.id.toLowerCase().includes(term) ||
        o.buyer.toLowerCase().includes(term) ||
        o.items.toLowerCase().includes(term)
      );
    }
    return true;
  });
  const displayedQueue = showAllQueue ? filteredQueue : filteredQueue.slice(0, 6);

  const handleSubmit = (e) => {
    e.preventDefault();
    onTrackChange(inputVal.trim());
  };

  return (
    <section
      id="trackOrder"
      className="mt-16 scroll-mt-24"
      aria-label="Track proses order website buyer"
    >
      {/* Header + Summary Pills */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 bg-pinksoft text-pinkdeep text-xs font-bold px-3 py-1 rounded-full border border-line mb-2">
            <Activity className="w-3.5 h-3.5" />
            live website progress
          </span>
          <h2 className="font-display text-2xl font-bold text-ink tracking-tight">
            kepoin progres web buyer~
          </h2>
          <p className="text-inksoft font-medium text-xs sm:text-sm mt-1">
            klik kartu di bawah atau ketik namamu buat lihat udah sampai mana bikinnya
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            {liveCount} Selesai
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-pinkdeep text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-pinkdeep animate-pulse" />
            {activeCount} Proses
          </span>
        </div>
      </div>

      {/* Filter Pills for Many Orders */}
      <div className="flex gap-1.5 flex-wrap mb-3.5">
        {[
          { key: "semua", label: `semua (${orders.length})` },
          { key: "menunggu brief & dp", label: "baru masuk" },
          { key: "desain & coding", label: "lagi dibikin" },
          { key: "revisi & testing", label: "revisi" },
          { key: "selesai & live", label: "selesai & live" },
        ].map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => {
              setStatusFilter(f.key);
              setShowAllQueue(false);
            }}
            className={`px-3 py-1 rounded-full text-[11px] font-bold transition ${
              statusFilter === f.key
                ? "bg-gradient-to-r from-pinkdeep to-pinkbrand text-white shadow-sm"
                : "bg-white/80 text-inksoft border border-line hover:border-pinkbrand hover:text-pinkdeep"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Live Queue Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
        {!displayedQueue.length ? (
          <div className="sm:col-span-3 text-center py-6 px-4 glass-panel rounded-2xl text-inksoft text-xs font-medium">
            belum ada antrian di filter ini~
          </div>
        ) : (
          displayedQueue.map((o) => {
            const isSelected = found && found.id === o.id;
            const meta = getProgressMeta(o.status);
            return (
              <button
                key={o.id}
                type="button"
                onClick={(e) => {
                  onTrackChange(o.id);
                  burstHearts(e.currentTarget, 5);
                }}
                className={`text-left rounded-2xl p-3.5 border transition-all active:scale-[0.98] ${
                  isSelected
                    ? "bg-white border-2 border-pinkdeep shadow-cardHover -translate-y-0.5"
                    : "bg-white/80 border-rose-100 hover:border-rose-300 hover:bg-white shadow-sm"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-pinkdeep to-pink-400 text-white font-display font-bold text-xs grid place-items-center flex-none">
                      {o.buyer.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <div className="font-display font-bold text-sm text-ink truncate">
                        {o.buyer}
                      </div>
                      <div className="text-[10px] font-bold text-inksoft">{o.id}</div>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full border capitalize whitespace-nowrap ${statusBadgeClass(
                      o.status
                    )}`}
                  >
                    {meta.pct}%
                  </span>
                </div>

                <div className="text-[11px] font-medium text-inksoft truncate mb-2">
                  {o.items.split("—")[0].trim()}
                </div>

                <div className="flex items-center justify-between gap-1.5 mb-2">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full border capitalize truncate ${statusBadgeClass(
                      o.status
                    )}`}
                  >
                    {o.status}
                  </span>
                </div>

                <div className="w-full h-1.5 rounded-full bg-rose-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      o.status === "selesai & live"
                        ? "bg-emerald-500"
                        : o.status === "dibatalkan"
                        ? "bg-rose-400"
                        : "bg-gradient-to-r from-pinkdeep to-pink-400"
                    }`}
                    style={{ width: `${meta.pct}%` }}
                  />
                </div>
              </button>
            );
          })
        )}
      </div>

      {filteredQueue.length > 6 && (
        <div className="text-center mb-5">
          <button
            type="button"
            onClick={() => setShowAllQueue((v) => !v)}
            className="px-4 py-1.5 rounded-full bg-white border border-line text-pinkdeep text-xs font-bold hover:bg-pinksoft transition"
          >
            {showAllQueue
              ? "tampilkan lebih sedikit"
              : `lihat semua antrian (${filteredQueue.length})`}
          </button>
        </div>
      )}

      {/* Search & Detailed Live Tracker Card */}
      <div className="glass-panel rounded-3xl p-5 sm:p-6">
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-inksoft pointer-events-none" />
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="cari nama atau kode… misal bebew, ane, cici"
              aria-label="Cari kode order website"
              className="w-full h-11 border border-line rounded-full pl-11 pr-4 text-sm font-bold text-ink bg-white/90 placeholder:text-inksoft/50 focus:border-pinkdeep focus:bg-white transition"
            />
          </div>
          <button
            type="submit"
            className="h-11 px-5 rounded-full bg-gradient-to-r from-pinkdeep to-pinkbrand text-white font-bold text-sm shadow-glow hover:brightness-105 active:scale-95 transition"
          >
            cek sekarang
          </button>
        </form>

        {/* Detailed Result */}
        <div className="mt-5">
          {!found ? (
            <div className="text-center py-10 px-4 border border-rose-200/70 rounded-2xl bg-white/50 text-inksoft font-medium text-sm">
              {q ? (
                <>
                  Order <b>{trackedOrderId}</b> belum ditemukan. Coba klik salah satu kartu antrian di atas.
                </>
              ) : (
                "Pilih salah satu kartu antrian atau ketik nama/kode order di atas."
              )}
            </div>
          ) : (
            <div className="rounded-2xl p-5 bg-white/95 border border-rose-100 shadow-sm animate-popIn">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="font-display text-xl font-extrabold text-ink">
                    {found.id}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-pinkdeep bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-100">
                    <CustomEmoji name="heart" className="w-3 h-3" />
                    {found.buyer}
                  </span>
                  {found.mine && (
                    <span className="bg-emerald-50 text-emerald-700 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-200">
                      Order Kamu
                    </span>
                  )}
                </div>
                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full border capitalize ${statusBadgeClass(
                    found.status
                  )}`}
                >
                  {found.status}
                </span>
              </div>

              <p className="text-sm font-semibold text-ink mt-2.5">{found.items}</p>

              {/* Developer Update & Preview Link */}
              <div className="mt-3 p-3.5 rounded-xl bg-rose-50/50 border border-rose-100 text-xs sm:text-sm font-medium text-inksoft flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="flex items-start gap-2">
                  <MessageSquare className="w-4 h-4 text-pinkdeep flex-none mt-0.5" />
                  <div>
                    <span className="font-bold text-ink">Update Progres:</span>{" "}
                    {found.progressNote || "Sedang dicek oleh developer."}
                  </div>
                </div>
                {found.previewUrl && (
                  <a
                    href={/^https?:\/\//i.test(found.previewUrl) ? found.previewUrl : `https://${found.previewUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-emerald-200 text-emerald-700 text-xs font-bold whitespace-nowrap shadow-sm hover:bg-emerald-50 hover:border-emerald-300 transition"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    buka link web
                  </a>
                )}
              </div>

              {found.status === "dibatalkan" ? (
                <div className="mt-4 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 font-semibold text-sm flex items-center justify-between flex-wrap gap-2">
                  <span className="inline-flex items-center gap-2">
                    <XCircle className="w-4 h-4" />
                    Order ini dibatalkan. Hubungi admin jika ingin konsultasi ulang.
                  </span>
                  <a
                    href="https://whatsapp.com/channel/0029VbAOnRWGuflq2DqCZE2F"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 rounded-lg bg-white text-rose-700 border border-rose-200 text-xs font-bold"
                  >
                    Hubungi Admin
                  </a>
                </div>
              ) : (
                <div className="mt-5 space-y-4">
                  {/* Progress Bar */}
                  <div>
                    <div className="flex justify-between text-xs font-bold text-inksoft mb-2">
                      <span>Progres Pembuatan Website</span>
                      <span className="text-pinkdeep">{pct}%</span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-rose-100 overflow-hidden relative">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-pinkdeep via-pink-500 to-violet-500 transition-all duration-700 relative overflow-hidden"
                        style={{ width: `${pct}%` }}
                      >
                        <div className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-shimmerSweep" />
                      </div>
                    </div>
                  </div>

                  {/* 4-Step Timeline */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                    {stepsMeta.map((st) => {
                      const done = step >= st.n;
                      const active = step === st.n;
                      const IconComp = st.Icon;
                      return (
                        <div
                          key={st.n}
                          className={`p-3 rounded-2xl border transition ${
                            active
                              ? "bg-rose-50/80 border-pinkdeep shadow-sm"
                              : done
                              ? "bg-emerald-50/60 border-emerald-200"
                              : "bg-white/60 border-rose-100 opacity-55"
                          }`}
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <span
                              className={`w-6 h-6 rounded-lg grid place-items-center ${
                                active
                                  ? "bg-pinkdeep text-white"
                                  : done
                                  ? "bg-emerald-500 text-white"
                                  : "bg-rose-100 text-inksoft"
                              }`}
                            >
                              {done && !active ? (
                                <Check className="w-3.5 h-3.5" />
                              ) : (
                                <IconComp className="w-3.5 h-3.5" />
                              )}
                            </span>
                            <span className="font-display font-bold text-xs sm:text-sm text-ink">
                              {st.title}
                            </span>
                          </div>
                          <p className="text-[11px] font-medium text-inksoft">{st.sub}</p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Checklist Deliverables */}
                  <div className="p-3.5 rounded-2xl bg-rose-50/35 border border-rose-100">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-inksoft mb-2.5">
                      Checklist Pengerjaan Website
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {deliverables.map((item) => {
                        const isDone = step >= item.doneAt;
                        return (
                          <div
                            key={item.label}
                            className={`flex items-center gap-2 text-xs font-semibold ${
                              isDone ? "text-emerald-700" : "text-inksoft/70"
                            }`}
                          >
                            {isDone ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-none" />
                            ) : (
                              <CircleDashed className="w-4 h-4 text-rose-300 flex-none" />
                            )}
                            <span>{item.label}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between mt-4 pt-3 border-t border-rose-100 text-xs font-semibold text-inksoft">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> {found.time}
                </span>
                <span className="font-display text-base font-extrabold text-ink">
                  Estimasi: {found.total}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Buyer Personal Order History */}
      {mineOrders.length > 0 && (
        <div className="mt-6">
          <div className="flex items-baseline justify-between gap-2 flex-wrap mb-3">
            <h3 className="font-display text-lg font-extrabold text-ink">
              Order Baru Kamu di Sesi Ini
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {mineOrders.map((o, idx) => (
              <article
                key={o.id}
                className="glass-panel rounded-2xl p-4 hover:-translate-y-1 transition animate-popIn"
                style={{ animationDelay: `${Math.min(idx * 0.06, 0.36)}s` }}
              >
                <div className="flex justify-between items-center gap-2">
                  <span className="font-display font-extrabold text-ink text-base">
                    {o.id} · {o.buyer}
                  </span>
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border capitalize ${statusBadgeClass(
                      o.status
                    )}`}
                  >
                    {o.status}
                  </span>
                </div>
                <p className="text-xs font-medium text-inksoft mt-1.5 leading-relaxed">
                  {o.items}
                </p>
                <div className="flex justify-between items-center mt-3 pt-2.5 border-t border-rose-100">
                  <span className="text-[11px] font-medium text-inksoft">{o.time}</span>
                  <button
                    type="button"
                    onClick={() => {
                      onTrackChange(o.id);
                      document
                        .getElementById("trackOrder")
                        ?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-rose-50 text-pinkdeep font-bold text-xs hover:bg-rose-100 transition"
                  >
                    Lacak Detail <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
