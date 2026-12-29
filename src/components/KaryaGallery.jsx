import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Layers, ArrowUpRight, Monitor, Smartphone, Sparkles, X, Clock, User, ExternalLink } from "lucide-react";
import { KARYA_CATEGORIES } from "../data/storeData";
import { burstHearts } from "../utils/particles";
import CustomEmoji from "./CustomEmoji";

function resolveAsset(src) {
  if (!src) return "";
  if (/^https?:\/\//i.test(src) || src.startsWith("data:")) return src;
  return `${import.meta.env.BASE_URL}${src.replace(/^\/+/, "")}`;
}

function karyaCatLabel(key) {
  const f = KARYA_CATEGORIES.find((c) => c.key === key);
  return f ? f.label.replace(/^[^ ]+ /, "") : key;
}

function KaryaMockup({ k, large = false, viewMode = "auto", activeImg }) {
  const h = large ? "h-60 sm:h-72" : "h-48";
  const type =
    viewMode === "mobile"
      ? "mobile"
      : viewMode === "desktop"
      ? "browser"
      : k.previewType;
  const imgSrc = resolveAsset(activeImg || k.image);

  if (type === "browser") {
    return (
      <div
        className={`${h} rounded-2xl p-3 flex flex-col justify-between relative overflow-hidden`}
        style={{ background: `linear-gradient(135deg, ${k.accent}, ${k.accent2})` }}
      >
        <div className="bg-white/95 backdrop-blur rounded-xl p-2 shadow-lg flex-1 flex flex-col gap-1.5 border border-white/60 overflow-hidden">
          <div className="flex items-center justify-between border-b border-rose-100 pb-1 px-1 shrink-0">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-400" />
              <span className="w-2 h-2 rounded-full bg-amber-300" />
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
            </div>
            <span className="text-[9px] font-bold text-inksoft truncate max-w-[160px]">
              {k.liveUrl ? k.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "") : k.title}
            </span>
          </div>
          {imgSrc ? (
            <div className="flex-1 overflow-hidden rounded-lg bg-rose-50/40">
              <img
                src={imgSrc}
                alt={k.title}
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>
          ) : (
            <>
              <div
                className="h-9 rounded-lg flex items-center justify-between px-3 text-[11px] font-bold text-white shadow-sm"
                style={{ background: `linear-gradient(90deg, ${k.accent2}, ${k.accent})` }}
              >
                <span className="truncate">{k.title}</span>
                <span className="px-1.5 py-0.5 rounded bg-white/25 text-[9px]">LIVE</span>
              </div>
              <div className="grid grid-cols-3 gap-2 flex-1">
                <div className="rounded-lg bg-rose-50/80 border border-rose-100 p-1.5 flex flex-col justify-end">
                  <div className="h-1.5 w-3/4 rounded bg-rose-200" />
                </div>
                <div className="rounded-lg bg-rose-50/80 border border-rose-100 p-1.5 flex flex-col justify-end">
                  <div className="h-1.5 w-2/3 rounded bg-rose-200" />
                </div>
                <div className="rounded-lg bg-rose-50/80 border border-rose-100 p-1.5 flex flex-col justify-end">
                  <div className="h-1.5 w-4/5 rounded bg-rose-200" />
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${h} rounded-2xl p-3.5 flex items-center justify-center relative overflow-hidden`}
      style={{ background: `linear-gradient(135deg, ${k.accent}, ${k.accent2})` }}
    >
      <div className="w-36 sm:w-44 h-full bg-white/95 rounded-[22px] p-2 shadow-xl border-2 border-white flex flex-col items-center gap-1.5 overflow-hidden">
        <div className="w-10 h-1 rounded-full bg-rose-100 shrink-0" />
        {imgSrc ? (
          <div className="w-full flex-1 overflow-hidden rounded-[14px] border border-rose-100">
            <img src={imgSrc} alt={k.title} loading="lazy" className="w-full h-full object-cover object-top" />
          </div>
        ) : (
          <>
            <div
              className="w-9 h-9 rounded-full grid place-items-center text-white text-xs font-extrabold shadow"
              style={{ background: k.accent2 }}
            >
              ✦
            </div>
            <div className="w-20 h-2 rounded-full bg-rose-100" />
            <div className="w-full h-5 rounded-xl bg-rose-50 border border-rose-100" />
            <div className="w-full h-5 rounded-xl bg-rose-50 border border-rose-100" />
            <div className="w-full h-5 rounded-xl bg-rose-50 border border-rose-100" />
          </>
        )}
      </div>
    </div>
  );
}

export default function KaryaGallery({ karyaList, onRequestCustom }) {
  const [activeCat, setActiveCat] = useState("semua");
  const [selectedKarya, setSelectedKarya] = useState(null);
  const [modalView, setModalView] = useState("auto");
  const [activeImg, setActiveImg] = useState("");

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setSelectedKarya(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const visibleKarya = karyaList.filter((k) => {
    if (!k.visible) return false;
    if (activeCat !== "semua" && k.cat !== activeCat) return false;
    return true;
  });

  return (
    <section id="karya" className="mt-16 scroll-mt-24" aria-label="Hasil custom dan karya website">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 bg-violet-50 text-violet-500 text-xs font-bold px-3 py-1 rounded-full border border-violet-200/70 mb-2">
            <Layers className="w-3.5 h-3.5" />
            galeri karya
          </span>
          <h2 className="font-display text-2xl font-bold text-ink tracking-tight">
            hasil custom &amp; karya gemes
          </h2>
          <p className="text-inksoft font-medium text-xs sm:text-sm mt-1">
            kumpulan website lucu yang udah dibikinin buat buyer~ klik buat intip previewnya
          </p>
        </div>
        <p className="text-xs font-semibold text-inksoft bg-white/80 border border-rose-100 px-3 py-1 rounded-full">
          {visibleKarya.length} karya tampil
        </p>
      </div>

      {/* Filter Chips */}
      <div className="flex gap-1.5 flex-wrap mb-5" role="group" aria-label="Filter kategori karya">
        {KARYA_CATEGORIES.map((c) => {
          const active = c.key === activeCat;
          return (
            <button
              key={c.key}
              type="button"
              onClick={() => setActiveCat(c.key)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-semibold text-xs transition active:scale-95 ${
                active
                  ? "bg-gradient-to-r from-pinkdeep to-pinkbrand text-white shadow-sm"
                  : "bg-white/80 text-inksoft border border-line hover:border-pinkbrand hover:text-pinkdeep"
              }`}
            >
              <CustomEmoji name={c.emoji} className="w-3.5 h-3.5" />
              {c.label}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {!visibleKarya.length ? (
        <div className="text-center py-12 px-4 glass-panel rounded-3xl text-inksoft font-medium text-sm">
          Belum ada karya di kategori ini.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {visibleKarya.map((k, idx) => (
            <article
              key={k.id}
              onClick={() => {
                setModalView("auto");
                setActiveImg(k.image || (k.images && k.images[0]) || "");
                setSelectedKarya(k);
              }}
              className="shine-card glass-panel rounded-3xl p-4 hover:-translate-y-1.5 hover:shadow-cardHover transition-all duration-300 flex flex-col gap-3 animate-popIn cursor-pointer group"
              style={{ animationDelay: `${Math.min(idx * 0.05, 0.35)}s` }}
            >
              <div className="overflow-hidden rounded-2xl">
                <div className="transition-transform duration-500 group-hover:scale-[1.03]">
                  <KaryaMockup k={k} />
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 px-1">
                <span className="text-[11px] font-bold text-pinkdeep bg-rose-50 border border-rose-100 px-2.5 py-0.5 rounded-md">
                  {karyaCatLabel(k.cat)}
                </span>
                <span className="text-[11px] font-medium text-inksoft">
                  {k.duration} · {k.client}
                </span>
              </div>

              <div className="px-1">
                <h3 className="font-display text-lg font-extrabold text-ink leading-snug group-hover:text-pinkdeep transition">
                  {k.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-inksoft font-medium leading-relaxed mt-1">
                  {k.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-auto px-1">
                {k.tools.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-white/80 text-inksoft border border-rose-100"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="pt-2.5 px-1 border-t border-rose-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-inksoft">Preview Interaktif</span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-pinkdeep group-hover:translate-x-0.5 transition">
                  Lihat Detail <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Preview Modal (Portal to document.body so never clipped by parent overflow/transform) */}
      {selectedKarya &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] bg-ink/45 backdrop-blur-md flex items-center justify-center p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedKarya(null);
            }}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="kmTitle"
              className="bg-white/95 backdrop-blur-xl border-2 border-pinkbrand rounded-3xl p-5 sm:p-7 w-full max-w-2xl max-h-[90vh] overflow-y-auto nice-scroll shadow-2xl animate-popIn relative"
            >
              <button
                type="button"
                onClick={() => setSelectedKarya(null)}
                aria-label="Tutup preview"
                className="sticky float-right top-0 z-10 w-9 h-9 rounded-full bg-rose-50 text-ink grid place-items-center hover:bg-rose-100 hover:text-pinkdeep transition"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="inline-flex items-center gap-1.5 bg-rose-50 text-pinkdeep text-xs font-bold px-3 py-1 rounded-full border border-rose-100 mb-2">
                <Sparkles className="w-3.5 h-3.5" /> {karyaCatLabel(selectedKarya.cat)}
              </span>
              <h2
                id="kmTitle"
                className="font-display text-2xl font-extrabold text-ink mb-3 pr-8"
              >
                {selectedKarya.title}
              </h2>

              <div className="flex gap-1.5 mb-3">
                {[
                  { key: "auto", label: "Default", Icon: Sparkles },
                  { key: "desktop", label: "Desktop", Icon: Monitor },
                  { key: "mobile", label: "Mobile", Icon: Smartphone },
                ].map((m) => {
                  const IconComp = m.Icon;
                  return (
                    <button
                      key={m.key}
                      type="button"
                      onClick={() => setModalView(m.key)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                        modalView === m.key
                          ? "bg-pinkdeep text-white border-pinkdeep"
                          : "bg-white text-inksoft border-rose-100 hover:border-rose-300"
                      }`}
                    >
                      <IconComp className="w-3.5 h-3.5" />
                      {m.label}
                    </button>
                  );
                })}
              </div>

              <KaryaMockup k={selectedKarya} large viewMode={modalView} activeImg={activeImg} />

              {selectedKarya.images && selectedKarya.images.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pt-3 pb-1">
                  {selectedKarya.images.map((img, i) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setActiveImg(img)}
                      className={`h-14 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                        (activeImg || selectedKarya.image) === img
                          ? "border-pinkdeep scale-[1.03] shadow-sm"
                          : "border-rose-100 opacity-65 hover:opacity-100"
                      }`}
                    >
                      <img src={resolveAsset(img)} alt={`${selectedKarya.title} ${i + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-2 gap-3 mt-4 text-xs font-semibold">
                <div className="p-3 rounded-2xl bg-rose-50/50 border border-rose-100 flex items-center gap-2.5">
                  <User className="w-4 h-4 text-pinkdeep" />
                  <div>
                    <span className="text-inksoft block text-[11px]">Buyer</span>
                    <span className="text-ink font-bold text-sm">{selectedKarya.client}</span>
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-rose-50/50 border border-rose-100 flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-pinkdeep" />
                  <div>
                    <span className="text-inksoft block text-[11px]">Waktu Pengerjaan</span>
                    <span className="text-ink font-bold text-sm">{selectedKarya.duration}</span>
                  </div>
                </div>
              </div>

              <p className="text-sm font-medium text-inksoft leading-relaxed mt-3.5">
                {selectedKarya.summary}
              </p>
              {selectedKarya.details && selectedKarya.details.length > 0 && (
                <ul className="mt-3 space-y-1.5 text-xs sm:text-[13px] font-medium text-inksoft">
                  {selectedKarya.details.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-pinkdeep shrink-0" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-3 p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold">
                “{selectedKarya.quote}”
              </div>
              <div className="flex flex-wrap gap-1.5 mt-3.5">
                {selectedKarya.tools.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-semibold px-3 py-1 rounded-lg bg-rose-50/60 border border-rose-100 text-inksoft"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-2.5 mt-5 flex-wrap">
                {selectedKarya.liveUrl && (
                  <a
                    href={/^https?:\/\//i.test(selectedKarya.liveUrl) ? selectedKarya.liveUrl : `https://${selectedKarya.liveUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 h-12 px-5 rounded-full bg-white border border-line text-pinkdeep font-bold text-sm hover:bg-pinksoft transition"
                  >
                    <ExternalLink className="w-4 h-4" />
                    kunjungi web
                  </a>
                )}
                <button
                  type="button"
                  onClick={(e) => {
                    burstHearts(e.currentTarget, 12);
                    onRequestCustom(selectedKarya);
                    setSelectedKarya(null);
                  }}
                  className="flex-1 h-12 px-5 rounded-full bg-gradient-to-r from-pinkdeep to-pinkbrand text-white font-bold text-sm shadow-glow hover:brightness-105 transition"
                >
                  mau web gemes kayak gini~
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
