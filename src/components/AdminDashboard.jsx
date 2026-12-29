import { useState } from "react";
import { LogOut, Plus, RotateCcw, Check, Trash2, Eye, EyeOff, Search } from "lucide-react";
import { CATEGORIES, ORDER_STATUSES, KARYA_CATEGORIES } from "../data/storeData";
import { burstHearts } from "../utils/particles";

function catLabel(key) {
  const f = CATEGORIES.find((c) => c.key === key);
  return f ? f.label.replace(/^[^ ]+ /, "") : key;
}

function karyaCatLabel(key) {
  const f = KARYA_CATEGORIES.find((c) => c.key === key);
  return f ? f.label.replace(/^[^ ]+ /, "") : key;
}

function statusBadgeClass(status) {
  if (status === "desain & coding") return "bg-blue-50 text-blue-600 border-blue-200";
  if (status === "revisi & testing") return "bg-violet-50 text-violet-600 border-violet-200";
  if (status === "selesai & live") return "bg-emerald-50 text-emerald-600 border-emerald-200";
  if (status === "dibatalkan") return "bg-rose-50 text-rose-600 border-rose-200";
  return "bg-amber-50 text-amber-700 border-amber-200";
}

export default function AdminDashboard({
  products,
  setProducts,
  orders,
  setOrders,
  karyaList,
  setKaryaList,
  testimonials,
  setTestimonials,
  onResetCatalog,
  onExit,
  toast,
}) {
  const [orderSearch, setOrderSearch] = useState("");
  const [orderFilter, setOrderFilter] = useState("semua");

  const filteredOrders = orders.filter((o) => {
    if (orderFilter !== "semua" && o.status !== orderFilter) return false;
    const q = orderSearch.trim().toLowerCase();
    if (q) {
      return o.id.toLowerCase().includes(q) || o.buyer.toLowerCase().includes(q);
    }
    return true;
  });
  const splitList = (s) =>
    String(s || "")
      .split(",")
      .map((x) => x.trim())
      .filter(Boolean);

  const updateProduct = (idx, field, value) => {
    setProducts((prev) =>
      prev.map((p, i) => {
        if (i !== idx) return p;
        const next = { ...p };
        if (field === "plans") {
          const list = splitList(value);
          next.plans = list.length ? list : ["1 halaman"];
        } else if (field === "durations") {
          const list = splitList(value);
          next.durations = list.length ? list : ["2-3 hari"];
        } else if (field === "price") {
          next.price = value.trim() ? value : "xxx";
        } else {
          next[field] = value;
        }
        return next;
      })
    );
  };

  const deleteProduct = (idx) => {
    const removed = products[idx];
    setProducts((prev) => prev.filter((_, i) => i !== idx));
    if (removed) toast(`${removed.name} dihapus dari paket website`);
  };

  const addProduct = () => {
    setProducts((prev) => [
      {
        id: `web-${Date.now()}`,
        name: "Paket Website Baru",
        cat: "custom",
        color: "#e11d74",
        desc: "deskripsi paket website custom.",
        plans: ["1 halaman", "multi section"],
        durations: ["2-3 hari", "4-5 hari"],
        price: "xxx",
      },
      ...prev,
    ]);
    toast("Paket website baru ditambah di paling atas");
  };

  const addKarya = () => {
    setKaryaList((prev) => [
      {
        id: `k-${Date.now()}`,
        title: "Custom Web Landing Baru",
        cat: "landing",
        client: "b***",
        duration: "2 hari",
        accent: "#f472b6",
        accent2: "#e11d74",
        tools: ["React + Vite", "Tailwind CSS", "Animasi Interaktif"],
        summary: "Karya website baru yang ditambahkan dari dashboard admin.",
        quote: "Hasilnya rapi dan cepat banget ♡",
        visible: true,
        previewType: "browser",
      },
      ...prev,
    ]);
    toast("Karya website baru ditambahkan ke galeri");
  };

  return (
    <div id="adminView" className="animate-popIn mt-8">
      <div className="flex items-center justify-between gap-3 flex-wrap mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200 mb-1.5">
            Admin Mode
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
            Dashboard Admin Ane
          </h2>
          <p className="text-inksoft font-medium text-sm">
            Kelola order website buyer, update progres live, paket website, karya, dan testimoni.
          </p>
        </div>
        <button
          type="button"
          onClick={onExit}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-rose-200 bg-white text-ink text-xs font-bold hover:border-pinkdeep hover:text-pinkdeep transition shadow-sm"
        >
          <LogOut className="w-3.5 h-3.5" /> Keluar
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 my-4">
        {[
          { label: "Omzet Web", val: "xxx", color: "text-pinkdeep" },
          {
            label: "Diproses",
            val: orders.filter(
              (o) => o.status === "desain & coding" || o.status === "revisi & testing"
            ).length,
            color: "text-blue-600",
          },
          { label: "Total Order", val: orders.length, color: "text-ink" },
          {
            label: "Web Live",
            val: orders.filter((o) => o.status === "selesai & live").length,
            color: "text-emerald-600",
          },
          { label: "Paket Web", val: products.length, color: "text-ink" },
          {
            label: "Karya Web",
            val: karyaList.filter((k) => k.visible).length,
            color: "text-violet-600",
          },
          {
            label: "Testimoni",
            val: testimonials.filter((t) => t.visible).length,
            color: "text-ink",
          },
        ].map((s) => (
          <div
            key={s.label}
            className="glass-panel rounded-2xl p-4 text-center hover:-translate-y-0.5 transition"
          >
            <div className={`font-display text-2xl font-extrabold ${s.color}`}>{s.val}</div>
            <div className="text-xs font-semibold text-inksoft mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Orders Management */}
      <section className="mt-8" aria-label="Order website masuk">
        <div className="flex items-baseline justify-between gap-2 flex-wrap mb-3">
          <h2 className="font-display text-xl font-extrabold text-ink">
            Order Website Masuk &amp; Update Progres
          </h2>
          <p className="text-xs font-medium text-inksoft">
            Perubahan langsung tampil di tracker buyer
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 mb-3">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-inksoft absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={orderSearch}
              onChange={(e) => setOrderSearch(e.target.value)}
              placeholder="Cari nama buyer atau kode WEB-xxx..."
              className="w-full border border-rose-200 rounded-xl pl-9 pr-3 py-1.5 text-xs font-medium text-ink bg-white"
            />
          </div>
          <select
            value={orderFilter}
            onChange={(e) => setOrderFilter(e.target.value)}
            className="border border-rose-200 rounded-xl px-3 py-1.5 text-xs font-semibold text-ink bg-white"
          >
            <option value="semua">Semua Status ({orders.length})</option>
            {ORDER_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[560px] overflow-y-auto pr-1 nice-scroll">
          {filteredOrders.map((o) => {
            const idx = orders.findIndex((item) => item.id === o.id);
            return (
            <article
              key={o.id}
              className="glass-panel rounded-2xl p-4 flex flex-col gap-2.5 animate-popIn"
            >
              <div className="flex justify-between items-center gap-2">
                <span className="font-display font-extrabold text-ink text-base">
                  {o.id}
                </span>
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border capitalize ${statusBadgeClass(
                    o.status
                  )}`}
                >
                  {o.status}
                </span>
              </div>
              <div className="font-semibold text-xs text-ink flex items-center gap-2">
                <span>{o.buyer}</span>
                {o.mine && (
                  <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                    Buyer Demo
                  </span>
                )}
              </div>
              <p className="text-xs font-medium text-inksoft">{o.items}</p>

              <label className="text-[11px] font-semibold text-inksoft flex flex-col gap-1">
                Tahap Pengerjaan
                <select
                  value={o.status}
                  onChange={(e) => {
                    const val = e.target.value;
                    setOrders((prev) =>
                      prev.map((item, i) => (i === idx ? { ...item, status: val } : item))
                    );
                    burstHearts(e.currentTarget, 6);
                    toast(`Status ${o.id} diubah ke ${val}`);
                  }}
                  className="border border-rose-200 rounded-xl px-3 py-1.5 text-xs font-semibold text-ink bg-white"
                >
                  {ORDER_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </label>

              <label className="text-[11px] font-semibold text-inksoft flex flex-col gap-1">
                Catatan Progres
                <input
                  type="text"
                  value={o.progressNote || ""}
                  onChange={(e) => {
                    const val = e.target.value;
                    setOrders((prev) =>
                      prev.map((item, i) =>
                        i === idx ? { ...item, progressNote: val } : item
                      )
                    );
                  }}
                  className="border border-rose-200 rounded-xl px-3 py-1.5 text-xs font-medium text-ink bg-white"
                />
              </label>

              <label className="text-[11px] font-semibold text-inksoft flex flex-col gap-1">
                Link Preview / Live Web
                <input
                  type="text"
                  placeholder="https://..."
                  value={o.previewUrl || ""}
                  onChange={(e) => {
                    const val = e.target.value;
                    setOrders((prev) =>
                      prev.map((item, i) =>
                        i === idx ? { ...item, previewUrl: val } : item
                      )
                    );
                  }}
                  className="border border-rose-200 rounded-xl px-3 py-1.5 text-xs font-medium text-ink bg-white"
                />
              </label>
            </article>
            );
          })}
        </div>
      </section>

      {/* Catalog Management */}
      <section className="mt-10" aria-label="Edit paket website">
        <div className="flex items-baseline justify-between gap-2 flex-wrap mb-3">
          <h2 className="font-display text-xl font-extrabold text-ink">
            Paket Website
          </h2>
        </div>
        <div className="glass-panel rounded-3xl p-5">
          <div className="flex flex-col gap-3 max-h-[460px] overflow-y-auto pr-1 nice-scroll">
            {products.map((p, idx) => (
              <div
                key={p.id}
                className="border border-rose-100 rounded-2xl p-3.5 bg-white/80"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  <label className="text-xs font-semibold text-inksoft flex flex-col gap-1">
                    Nama Paket Web
                    <input
                      className="border border-rose-200 rounded-xl px-2.5 py-1.5 bg-white text-ink text-xs font-medium"
                      value={p.name}
                      onChange={(e) => updateProduct(idx, "name", e.target.value)}
                    />
                  </label>
                  <label className="text-xs font-semibold text-inksoft flex flex-col gap-1">
                    Kategori
                    <select
                      className="border border-rose-200 rounded-xl px-2.5 py-1.5 bg-white text-ink text-xs font-medium"
                      value={p.cat}
                      onChange={(e) => updateProduct(idx, "cat", e.target.value)}
                    >
                      {CATEGORIES.slice(1).map((c) => (
                        <option key={c.key} value={c.key}>
                          {catLabel(c.key)}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="text-xs font-semibold text-inksoft flex flex-col gap-1">
                    Tipe / Skala (koma)
                    <input
                      className="border border-rose-200 rounded-xl px-2.5 py-1.5 bg-white text-ink text-xs font-medium"
                      defaultValue={p.plans.join(", ")}
                      onBlur={(e) => updateProduct(idx, "plans", e.target.value)}
                    />
                  </label>
                  <label className="text-xs font-semibold text-inksoft flex flex-col gap-1">
                    Estimasi (koma)
                    <input
                      className="border border-rose-200 rounded-xl px-2.5 py-1.5 bg-white text-ink text-xs font-medium"
                      defaultValue={p.durations.join(", ")}
                      onBlur={(e) => updateProduct(idx, "durations", e.target.value)}
                    />
                  </label>
                  <label className="text-xs font-semibold text-inksoft flex flex-col gap-1">
                    Harga
                    <input
                      className="border border-rose-200 rounded-xl px-2.5 py-1.5 bg-white text-ink text-xs font-medium"
                      value={p.price || "xxx"}
                      onChange={(e) => updateProduct(idx, "price", e.target.value)}
                    />
                  </label>
                  <label className="text-xs font-semibold text-inksoft flex flex-col gap-1">
                    Deskripsi
                    <input
                      className="border border-rose-200 rounded-xl px-2.5 py-1.5 bg-white text-ink text-xs font-medium"
                      value={p.desc}
                      onChange={(e) => updateProduct(idx, "desc", e.target.value)}
                    />
                  </label>
                </div>
                <div className="mt-2.5">
                  <button
                    type="button"
                    onClick={() => deleteProduct(idx)}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-lg border border-rose-200 bg-white text-xs font-bold text-pinkdeep hover:bg-rose-50"
                  >
                    <Trash2 className="w-3 h-3" /> Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-2 flex-wrap mt-4">
            <button
              type="button"
              onClick={addProduct}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-ink text-white font-bold text-xs hover:bg-pinkdeep transition"
            >
              <Plus className="w-3.5 h-3.5" /> Tambah Paket
            </button>
            <button
              type="button"
              onClick={onResetCatalog}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-rose-200 bg-white text-ink font-bold text-xs hover:border-pinkdeep transition"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Contoh
            </button>
            <button
              type="button"
              onClick={(e) => {
                burstHearts(e.currentTarget, 8);
                toast("Paket website diperbarui ♡");
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-pinkdeep to-pink-500 text-white font-bold text-xs shadow-sm"
            >
              <Check className="w-3.5 h-3.5" /> Simpan
            </button>
          </div>
        </div>
      </section>

      {/* Karya Management */}
      <section className="mt-10" aria-label="Kelola hasil karya">
        <div className="flex items-center justify-between gap-2 flex-wrap mb-3">
          <h2 className="font-display text-xl font-extrabold text-ink">
            Kelola Hasil Custom &amp; Karya
          </h2>
          <button
            type="button"
            onClick={addKarya}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-ink text-white font-bold text-xs hover:bg-pinkdeep transition"
          >
            <Plus className="w-3.5 h-3.5" /> Tambah Karya
          </button>
        </div>
        <div className="flex flex-col gap-2.5">
          {karyaList.map((k, idx) => (
            <div
              key={k.id}
              className={`glass-panel flex items-center justify-between gap-3 flex-wrap rounded-2xl p-3.5 ${
                k.visible ? "" : "opacity-60"
              }`}
            >
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="font-bold text-sm text-ink">
                  {k.title}{" "}
                  <span className="text-xs text-pinkdeep">({karyaCatLabel(k.cat)})</span>
                </div>
                <div className="text-xs text-inksoft font-medium truncate">
                  Buyer {k.client} · {k.summary}
                </div>
                <input
                  type="text"
                  placeholder="Link web asli (opsional, misal https://...)"
                  value={k.liveUrl || ""}
                  onChange={(e) => {
                    const val = e.target.value;
                    setKaryaList((prev) =>
                      prev.map((item, i) => (i === idx ? { ...item, liveUrl: val } : item))
                    );
                  }}
                  className="w-full max-w-md border border-rose-200 rounded-xl px-2.5 py-1 text-xs font-medium text-ink bg-white"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => {
                    setKaryaList((prev) =>
                      prev.map((item, i) =>
                        i === idx ? { ...item, visible: !item.visible } : item
                      )
                    );
                    toast(k.visible ? "Karya disembunyikan" : "Karya ditampilkan");
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-rose-200 bg-white text-xs font-bold text-inksoft hover:text-ink"
                >
                  {k.visible ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" /> Sembunyikan
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" /> Tampilkan
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setKaryaList((prev) => prev.filter((_, i) => i !== idx));
                    toast(`Karya ${k.title} dihapus`);
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-rose-200 bg-white text-xs font-bold text-pinkdeep hover:bg-rose-50"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Management */}
      <section className="mt-10" aria-label="Kelola testimoni">
        <div className="flex items-baseline justify-between gap-2 flex-wrap mb-3">
          <h2 className="font-display text-xl font-extrabold text-ink">
            Kelola Testimoni
          </h2>
        </div>
        <div className="flex flex-col gap-2.5">
          {!testimonials.length ? (
            <div className="text-center py-8 glass-panel rounded-2xl text-inksoft font-medium text-sm">
              Belum ada testimoni.
            </div>
          ) : (
            testimonials.map((t, idx) => (
              <div
                key={`${t.name}-${idx}`}
                className={`glass-panel flex items-center gap-3 flex-wrap rounded-2xl p-3.5 ${
                  t.visible ? "" : "opacity-55"
                }`}
              >
                <div
                  className="w-9 h-9 rounded-full grid place-items-center text-white flex-none font-display font-bold text-sm"
                  style={{ background: t.color || "#e11d74" }}
                  aria-hidden="true"
                >
                  {(t.name || "?").trim().charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-[200px]">
                  <div className="font-bold text-sm text-ink">
                    {t.name} · {t.app}
                  </div>
                  <p className="text-xs text-inksoft font-medium mt-0.5">“{t.text}”</p>
                </div>
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                    t.visible
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                      : "bg-rose-50 text-rose-600 border-rose-200"
                  }`}
                >
                  {t.visible ? "Tampil" : "Disembunyikan"}
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setTestimonials((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, visible: !item.visible } : item
                        )
                      );
                      toast(t.visible ? "Testimoni disembunyikan" : "Testimoni ditampilkan");
                    }}
                    className="px-3 py-1.5 rounded-lg border border-rose-200 bg-white text-xs font-bold text-inksoft"
                  >
                    {t.visible ? "Sembunyikan" : "Tampilkan"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTestimonials((prev) => prev.filter((_, i) => i !== idx));
                      toast(`Testimoni ${t.name} dihapus`);
                    }}
                    className="px-3 py-1.5 rounded-lg border border-rose-200 bg-white text-xs font-bold text-pinkdeep"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
