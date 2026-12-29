import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, MessageCircleHeart, BadgeCheck, Radio } from "lucide-react";
import { RATING_WORDS } from "../data/storeData";
import { burstHearts, rainHearts } from "../utils/particles";

function Stars({ rating }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`rating ${rating} dari 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i <= rating ? "fill-amber-400 text-amber-400" : "fill-rose-100 text-rose-100"
          }`}
        />
      ))}
    </div>
  );
}

function formatRelativeTime(ts, now) {
  if (!ts) return "Terverifikasi";
  const diffSec = Math.max(0, Math.floor((now - ts) / 1000));
  if (diffSec < 15) return "Baru saja";
  if (diffSec < 60) return `${diffSec} dtk lalu`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} mnt lalu`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr} jam lalu`;
  return `${Math.floor(diffHr / 24)} hr lalu`;
}

export default function TestimonialsSection({ testimonials, orders = [], onAddTestimonial, toast }) {
  const [filter, setFilter] = useState("semua");
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(2);
  const [now, setNow] = useState(Date.now());

  const [name, setName] = useState("");
  const [orderCode, setOrderCode] = useState("");
  const [app, setApp] = useState("");
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");

  useEffect(() => {
    const update = () => {
      if (window.innerWidth >= 700) setPerView(2);
      else setPerView(1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Live relative time ticker
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 15000);
    return () => clearInterval(id);
  }, []);

  const visibleList = testimonials.filter((t) => {
    if (!t.visible) return false;
    if (filter === "5") return t.rating === 5;
    if (filter === "4") return t.rating === 4;
    if (filter === "rendah") return t.rating <= 3;
    return true;
  });

  const maxIndex = Math.max(0, visibleList.length - perView);
  const safeIndex = Math.min(index, maxIndex);

  const move = (dir) => {
    setIndex((prev) => {
      const next = prev + dir;
      if (next > maxIndex) return 0;
      if (next < 0) return maxIndex;
      return next;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) {
      toast("Isi nama dan testimoninya dulu yaa");
      return;
    }
    const cleanCode = orderCode.trim().toUpperCase();
    const matchedOrder = cleanCode
      ? orders.find((o) => o.id.toUpperCase() === cleanCode)
      : null;

    const colors = ["#e11d74", "#7c3aed", "#0284c7", "#059669", "#db2777", "#d97706"];
    onAddTestimonial({
      id: `t-${Date.now()}`,
      name: name.trim(),
      app: app.trim() || (matchedOrder ? matchedOrder.items.split("—")[0].trim() : "Custom Website"),
      rating,
      text: text.trim(),
      color: colors[Math.floor(Math.random() * colors.length)],
      visible: true,
      isNew: true,
      verified: Boolean(matchedOrder),
      orderCode: matchedOrder ? matchedOrder.id : cleanCode || "",
      createdAt: Date.now(),
    });
    setName("");
    setOrderCode("");
    setApp("");
    setText("");
    setRating(5);
    setFilter("semua");
    setIndex(0);
    rainHearts();
    toast("Testimoni live terkirim & langsung tampil!");
  };

  return (
    <section id="testimoni" className="mt-16 scroll-mt-24" aria-label="Testimoni pembeli">
      <div className="flex items-end justify-between gap-3 flex-wrap mb-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap mb-2">
            <span className="inline-flex items-center gap-1.5 bg-rose-50 text-pinkdeep text-xs font-bold px-3 py-1 rounded-full border border-rose-200/70">
              <MessageCircleHeart className="w-3.5 h-3.5" />
              Buyer Reviews
            </span>
            <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-[11px] font-bold px-2.5 py-1 rounded-full border border-emerald-200">
              <Radio className="w-3 h-3 animate-pulse" />
              Live Real-Time ({testimonials.filter((t) => t.visible).length})
            </span>
          </div>
          <h2 className="font-display text-2xl font-bold text-ink tracking-tight">
            kata member &amp; buyer~
          </h2>
        </div>
      </div>

      <div className="flex gap-1.5 flex-wrap mb-5" role="group" aria-label="Filter rating testimoni">
        {[
          { key: "semua", label: "Semua Rating" },
          { key: "5", label: "★ 5.0" },
          { key: "4", label: "★ 4.0" },
          { key: "rendah", label: "★ ≤ 3" },
        ].map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => {
              setFilter(f.key);
              setIndex(0);
            }}
            className={`px-3.5 py-1.5 rounded-full font-semibold text-xs transition ${
              filter === f.key
                ? "bg-gradient-to-r from-pinkdeep to-pinkbrand text-white shadow-sm"
                : "bg-white/80 text-inksoft border border-line hover:border-pinkbrand"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {!visibleList.length ? (
        <div className="text-center py-10 px-4 glass-panel rounded-3xl text-inksoft font-medium text-sm">
          Belum ada testimoni dengan rating ini. Jadi yang pertama menulis di bawah!
        </div>
      ) : (
        <div className="relative">
          <div className="overflow-hidden py-2">
            <div
              className="flex gap-4 transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${safeIndex * (100 / perView)}%)`,
              }}
            >
              {visibleList.map((t, i) => (
                <div
                  key={t.id || `${t.name}-${i}`}
                  className="flex-none min-w-0"
                  style={{ width: `calc((100% - ${(perView - 1) * 16}px) / ${perView})` }}
                >
                  <article className="h-full glass-panel rounded-3xl p-5 relative hover:-translate-y-1 transition animate-popIn">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className="w-10 h-10 rounded-full grid place-items-center text-white flex-none font-display font-bold text-base shadow-sm"
                          style={{ background: t.color || "#e11d74" }}
                          aria-hidden="true"
                        >
                          {(t.name || "?").trim().charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <div className="font-bold text-sm text-ink truncate flex items-center gap-1">
                            {t.name}
                            {t.verified && (
                              <BadgeCheck
                                className="w-3.5 h-3.5 text-emerald-500 flex-none"
                                title="Verified Member Order"
                              />
                            )}
                          </div>
                          <span className="text-[11px] font-semibold text-pinkdeep bg-rose-50 px-2 py-0.5 rounded-md inline-block">
                            {t.app}
                          </span>
                        </div>
                      </div>
                      <span className="text-[10px] font-semibold text-inksoft whitespace-nowrap">
                        {formatRelativeTime(t.createdAt, now)}
                      </span>
                    </div>
                    <Stars rating={t.rating} />
                    <p className="text-inksoft font-medium leading-relaxed mt-2.5 text-xs sm:text-[13px]">
                      “{t.text}”
                    </p>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 mt-3">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Testimoni sebelumnya"
              className="w-10 h-10 rounded-full border border-rose-200 bg-white text-ink grid place-items-center shadow-sm hover:border-pinkdeep hover:text-pinkdeep transition"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-1.5">
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Ke halaman testimoni ${i + 1}`}
                  className={`h-2 rounded-full border-none transition-all duration-300 ${
                    i === safeIndex ? "w-6 bg-pinkdeep" : "w-2 bg-rose-200"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Testimoni berikutnya"
              className="w-10 h-10 rounded-full border border-rose-200 bg-white text-ink grid place-items-center shadow-sm hover:border-pinkdeep hover:text-pinkdeep transition"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Write Testimonial Form */}
      <div className="mt-6 glass-panel rounded-3xl p-6">
        <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
          <h3 className="font-display text-xl font-bold text-ink">
            tulis review gemesmu~
          </h3>
          <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
            langsung tampil live
          </span>
        </div>
        <p className="text-inksoft font-medium text-xs sm:text-sm mb-4">
          ceritain pengalamanmu di bawah, langsung muncul real-time di atas ya~
        </p>
        <form className="grid grid-cols-1 sm:grid-cols-2 gap-3" onSubmit={handleSubmit} autoComplete="off">
          <label className="text-xs font-semibold text-inksoft flex flex-col gap-1">
            Nama / Inisial Member
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Misal: cisaa"
              maxLength={40}
              className="border border-rose-200/80 rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink bg-white/80 placeholder:text-inksoft/50 focus:border-pinkdeep focus:bg-white transition"
            />
          </label>
          <label className="text-xs font-semibold text-inksoft flex flex-col gap-1">
            Kode Order (opsional, untuk badge Verified)
            <input
              type="text"
              value={orderCode}
              onChange={(e) => setOrderCode(e.target.value)}
              placeholder="Misal: WEB-101"
              maxLength={20}
              className="border border-rose-200/80 rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink bg-white/80 placeholder:text-inksoft/50 focus:border-pinkdeep focus:bg-white transition uppercase"
            />
          </label>
          <label className="sm:col-span-2 text-xs font-semibold text-inksoft flex flex-col gap-1">
            Jenis Website
            <input
              type="text"
              value={app}
              onChange={(e) => setApp(e.target.value)}
              placeholder="Misal: Web Toko / Bio Link / Landing Page"
              maxLength={40}
              className="border border-rose-200/80 rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink bg-white/80 placeholder:text-inksoft/50 focus:border-pinkdeep focus:bg-white transition"
            />
          </label>
          <label className="sm:col-span-2 text-xs font-semibold text-inksoft flex flex-col gap-1">
            Rating
            <span className="flex items-center gap-1" role="radiogroup" aria-label="Pilih rating bintang">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={(e) => {
                    setRating(s);
                    burstHearts(e.currentTarget, 4);
                  }}
                  aria-label={`${s} bintang`}
                  className="p-1 hover:scale-125 transition"
                >
                  <Star
                    className={`w-6 h-6 ${
                      s <= rating ? "fill-amber-400 text-amber-400" : "fill-rose-100 text-rose-200"
                    }`}
                  />
                </button>
              ))}
              <span className="font-bold text-pinkdeep text-xs ml-2">
                {RATING_WORDS[rating] || ""}
              </span>
            </span>
          </label>
          <label className="sm:col-span-2 text-xs font-semibold text-inksoft flex flex-col gap-1">
            Isi Testimoni
            <textarea
              rows={3}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Misal: Desainnya clean banget, responsif di HP dan cepat jadinya!"
              maxLength={280}
              className="border border-rose-200/80 rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink bg-white/80 placeholder:text-inksoft/50 focus:border-pinkdeep focus:bg-white transition resize-y"
            />
          </label>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="w-full h-11 px-5 rounded-full bg-gradient-to-r from-pinkdeep to-pinkbrand text-white font-bold text-sm shadow-glow hover:brightness-105 active:scale-95 transition"
            >
              kirim review sekarang~
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
