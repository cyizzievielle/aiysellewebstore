import { useState } from "react";
import { Search, X, Globe, Plus, Check, Clock, Layers } from "lucide-react";
import { CATEGORIES } from "../data/storeData";
import { burstHearts } from "../utils/particles";
import CustomEmoji from "./CustomEmoji";

function catLabel(key) {
  const found = CATEGORIES.find((c) => c.key === key);
  return found ? found.label.replace(/^[^ ]+ /, "") : key;
}

export default function CatalogSection({
  products,
  selection,
  onSelectPlan,
  onSelectDuration,
  onAddToCart,
}) {
  const [activeCat, setActiveCat] = useState("semua");
  const [query, setQuery] = useState("");
  const [justAddedId, setJustAddedId] = useState(null);

  const visibleProducts = products.filter((p) => {
    if (activeCat !== "semua" && p.cat !== activeCat) return false;
    if (query) {
      const hay = `${p.name} ${p.cat} ${p.desc} ${p.plans.join(" ")}`.toLowerCase();
      if (!hay.includes(query.toLowerCase())) return false;
    }
    return true;
  });

  const handleAdd = (p, e) => {
    onAddToCart(p);
    burstHearts(e.currentTarget, 8);
    setJustAddedId(p.id);
    setTimeout(() => {
      setJustAddedId((prev) => (prev === p.id ? null : prev));
    }, 850);
  };

  return (
    <div>
      {/* Search & Category Toolbar */}
      <div
        id="katalog"
        className="relative z-10 mb-6 glass-panel rounded-2xl p-4 scroll-mt-24"
      >
        <div className="flex gap-2.5 flex-wrap items-center">
          <div className="flex-1 min-w-[220px] relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-inksoft pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="cari paket web… misal toko, bio link, landing page"
              aria-label="Cari paket website"
              className="w-full h-11 border border-rose-200/80 rounded-xl pl-10 pr-4 text-sm font-medium text-ink bg-white/80 placeholder:text-inksoft/60 focus:border-pinkdeep focus:bg-white transition"
            />
          </div>
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="inline-flex items-center gap-1 px-3.5 h-11 rounded-xl border border-rose-200 bg-white text-pinkdeep font-semibold text-xs hover:bg-rose-50 transition"
            >
              <X className="w-3.5 h-3.5" /> Reset
            </button>
          )}
        </div>

        <div className="flex gap-1.5 flex-wrap mt-3" role="group" aria-label="Filter kategori website">
          {CATEGORIES.map((c) => {
            const count =
              c.key === "semua"
                ? products.length
                : products.filter((p) => p.cat === c.key).length;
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
                {c.label} <span className="opacity-65 ml-0.5">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Header */}
      <div className="flex items-baseline justify-between gap-3 flex-wrap mb-4 px-0.5">
        <h2 className="font-display text-2xl font-bold text-ink tracking-tight">
          mau bikin web apa nih?
        </h2>
        <p className="text-pinkdeep font-bold text-xs bg-pinksoft border border-line px-3 py-1 rounded-full">
          {visibleProducts.length} paket lucu
        </p>
      </div>

      {/* Grid */}
      {!visibleProducts.length ? (
        <div className="text-center py-14 px-5 glass-panel rounded-3xl text-inksoft font-medium text-sm">
          Paket website belum ditemukan. Coba kata kunci lain atau tulis brief custom di form order.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {visibleProducts.map((p, idx) => {
            const sel = selection[p.id] || {
              plan: p.plans[0] || "",
              duration: p.durations[0] || "",
            };
            const isAdded = justAddedId === p.id;
            return (
              <article
                key={p.id}
                className="shine-card glass-panel rounded-2xl p-5 hover:-translate-y-1.5 hover:shadow-cardHover transition-all duration-300 flex flex-col gap-3.5 animate-popIn"
                style={{ animationDelay: `${Math.min(idx * 0.04, 0.35)}s` }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-11 h-11 flex-none rounded-xl grid place-items-center text-white shadow-sm"
                      style={{ background: p.color || "#e11d74" }}
                      aria-hidden="true"
                    >
                      <Globe className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-extrabold text-ink truncate">
                        {p.name}
                      </h3>
                      <span className="text-[11px] font-semibold text-pinkdeep bg-rose-50 border border-rose-100 px-2 py-0.5 rounded-md inline-block mt-0.5">
                        {catLabel(p.cat)}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-inksoft text-xs sm:text-[13px] font-medium leading-relaxed">
                  {p.desc}
                </p>

                <div>
                  <div className="flex items-center gap-1 text-[11px] font-bold text-inksoft mb-1.5">
                    <Layers className="w-3 h-3 text-pinkdeep" /> pilih tipe web
                  </div>
                  <div className="flex gap-1.5 flex-wrap">
                    {p.plans.map((pl) => (
                      <button
                        key={pl}
                        type="button"
                        onClick={() => onSelectPlan(p.id, pl)}
                        className={`px-2.5 py-1 rounded-lg border font-semibold text-[11px] transition active:scale-95 ${
                          pl === sel.plan
                            ? "bg-rose-50 border-pinkdeep text-pinkdeep"
                            : "bg-white/80 border-rose-100 text-inksoft hover:border-rose-300"
                        }`}
                      >
                        {pl}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-1 text-[11px] font-bold text-inksoft mb-1.5">
                    <Clock className="w-3 h-3 text-pinkdeep" /> kira-kira jadinya
                  </div>
                  <div className="flex gap-1.5 flex-wrap">
                    {p.durations.map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => onSelectDuration(p.id, d)}
                        className={`px-2.5 py-1 rounded-lg border font-semibold text-[11px] transition active:scale-95 ${
                          d === sel.duration
                            ? "bg-rose-50 border-pinkdeep text-pinkdeep"
                            : "bg-white/80 border-rose-100 text-inksoft hover:border-rose-300"
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 mt-auto pt-3 border-t border-rose-100">
                  <div>
                    <div className="font-hand text-3xl leading-none font-bold text-pinkdeep lowercase">
                      {p.price || "xxx"}
                    </div>
                    <div className="text-[11px] font-medium text-inksoft">
                      tanya harga ke admin
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => handleAdd(p, e)}
                    className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full font-bold text-xs text-white shadow-sm hover:-translate-y-0.5 active:scale-95 transition ${
                      isAdded
                        ? "bg-emerald-400"
                        : "bg-gradient-to-r from-pinkdeep to-pinkbrand"
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> udah masuk
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" /> pilih ini
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
