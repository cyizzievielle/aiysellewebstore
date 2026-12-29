import { useState, useEffect, useRef, useCallback } from "react";
import { ShoppingBag, ArrowRight, X, Send } from "lucide-react";
import {
  DEFAULT_PRODUCTS,
  DEFAULT_KARYA,
  DEFAULT_ORDERS,
  DEFAULT_TESTIMONIALS,
  KARYA_CATEGORIES,
} from "./data/storeData";
import { rainHearts, burstHearts } from "./utils/particles";
import { publishRealtime, subscribeRealtime } from "./utils/realtime";
import Hero from "./components/Hero";
import CatalogSection from "./components/CatalogSection";
import CartPanel from "./components/CartPanel";
import OrderTracker from "./components/OrderTracker";
import KaryaGallery from "./components/KaryaGallery";
import TestimonialsSection from "./components/TestimonialsSection";
import HowToAndFaq from "./components/HowToAndFaq";
import AdminDashboard from "./components/AdminDashboard";
import PassModal from "./components/PassModal";
import CustomEmoji from "./components/CustomEmoji";

function useLocalState(key, initialValue) {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return typeof initialValue === "function" ? initialValue() : initialValue;
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [key, state]);

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === key && e.newValue) {
        try {
          setState(JSON.parse(e.newValue));
        } catch {
          // ignore
        }
      }
    };
    const unsub = subscribeRealtime((msg) => {
      if (msg.type === key && msg.payload !== undefined) {
        setState(msg.payload);
      }
    });
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener("storage", onStorage);
      unsub();
    };
  }, [key]);

  const setSyncedState = useCallback(
    (updater) => {
      setState((prev) => {
        const next = typeof updater === "function" ? updater(prev) : updater;
        publishRealtime(key, next);
        return next;
      });
    },
    [key]
  );

  return [state, setSyncedState];
}

const CARRD_TABS = [
  { key: "home", label: "home", shortLabel: "home", emoji: "heart" },
  { key: "paket", label: "paket web", shortLabel: "paket", emoji: "store" },
  { key: "track", label: "track web", shortLabel: "track", emoji: "rocket" },
  { key: "karya", label: "karya", shortLabel: "karya", emoji: "sparkle" },
  { key: "reviews", label: "reviews", shortLabel: "ulasan", emoji: "mail" },
];

export default function App() {
  const [products, setProducts] = useLocalState("ays_web_products_v6", DEFAULT_PRODUCTS);
  const [karyaList, setKaryaList] = useLocalState("ays_web_karya_v8", DEFAULT_KARYA);
  const [orders, setOrders] = useLocalState("ays_web_orders_v8", DEFAULT_ORDERS);
  const [testimonials, setTestimonials] = useLocalState("ays_web_testi_v6", DEFAULT_TESTIMONIALS);
  const [orderSeq, setOrderSeq] = useLocalState("ays_web_seq_v7", 105);

  const [activeTab, setActiveTab] = useState("home");
  const [cartOpen, setCartOpen] = useState(false);

  const [selection, setSelection] = useState({});
  const [cart, setCart] = useState([]);
  const [form, setForm] = useState({ name: "", contact: "", note: "" });
  const [trackedOrderId, setTrackedOrderId] = useState("WEB-104");
  const [role, setRole] = useState("buyer");
  const [passOpen, setPassOpen] = useState(false);

  const [toastMsg, setToastMsg] = useState("");
  const [toastShow, setToastShow] = useState(false);
  const toastTimer = useRef(null);
  const noteRef = useRef(null);

  const toast = useCallback((msg) => {
    setToastMsg(msg);
    setToastShow(true);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastShow(false), 2800);
  }, []);

  const switchTab = (tabKey) => {
    setActiveTab(tabKey);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectPlan = (id, plan) => {
    setSelection((prev) => ({
      ...prev,
      [id]: { ...(prev[id] || {}), plan },
    }));
  };

  const handleSelectDuration = (id, duration) => {
    setSelection((prev) => ({
      ...prev,
      [id]: { ...(prev[id] || {}), duration },
    }));
  };

  const handleAddToCart = (p) => {
    const sel = selection[p.id] || {};
    const plan = p.plans.includes(sel.plan) ? sel.plan : p.plans[0] || "";
    const duration = p.durations.includes(sel.duration) ? sel.duration : p.durations[0] || "";
    const key = `${p.id}|${plan}|${duration}`;

    setCart((prev) => {
      const idx = prev.findIndex((i) => i.key === key);
      if (idx > -1) {
        return prev.map((item, i) => (i === idx ? { ...item, qty: item.qty + 1 } : item));
      }
      return [
        ...prev,
        { key, id: p.id, name: p.name, plan, duration, price: p.price || "xxx", qty: 1 },
      ];
    });
    toast(`${p.name} (${plan}) masuk ke Order Web`);
  };

  const handleCreateOrder = () => {
    const note = form.note.trim();
    if (!cart.length && !note) {
      toast("Pilih paket website atau isi brief custom dulu yaa");
      return;
    }
    let items = cart
      .map((item) => `${item.name} — ${item.plan} — ${item.duration} x${item.qty}`)
      .join("; ");
    if (!items && note) items = `Custom Website: ${note}`;
    else if (note) items += ` · Brief: ${note}`;

    const newId = `WEB-${orderSeq}`;
    setOrderSeq((s) => s + 1);

    const newOrder = {
      id: newId,
      buyer: form.name.trim() || "buyer demo",
      items,
      total: "xxx",
      status: "menunggu brief & dp",
      progressNote: "Order website baru masuk, menunggu konfirmasi brief & DP.",
      previewUrl: "",
      time: "Baru saja · Order Demo",
      mine: true,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setTrackedOrderId(newId);
    setCart([]);
    setCartOpen(false);
    setActiveTab("track");
    toast(`Order ${newId} dibuat — pantau progresnya di tab Track Web`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCopyOrder = () => {
    const lines = [
      "Format Order Website — Aiyselle Web Studio",
      "",
      `Nama / Brand: ${form.name.trim() || "-"}`,
      `Kontak: ${form.contact.trim() || "-"}`,
      "",
      "Paket Website:",
    ];
    if (!cart.length) lines.push("- (Custom Request)");
    cart.forEach((item, i) => {
      lines.push(
        `${i + 1}. ${item.name} — ${item.plan} — est. ${item.duration} x${item.qty} — ${item.price}`
      );
    });
    lines.push("", "Estimasi Biaya: xxx");
    if (form.note.trim()) lines.push(`Brief / Konsep: ${form.note.trim()}`);

    const text = lines.join("\n");
    const done = () => toast("Format order tersalin ke clipboard");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, () => toast("Gagal menyalin otomatis"));
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        done();
      } catch {
        toast("Gagal menyalin otomatis");
      }
      document.body.removeChild(ta);
    }
  };

  const handleRequestCustom = (k) => {
    const catObj = KARYA_CATEGORIES.find((c) => c.key === k.cat);
    const catName = catObj ? catObj.label : k.cat;
    setForm((prev) => ({
      ...prev,
      note: `Mau pesan website mirip karya: ${k.title} (${catName})`,
    }));
    setCartOpen(true);
    toast("Brief custom website sudah diisi di form order");
    setTimeout(() => noteRef.current?.focus(), 300);
  };

  const cartCount = cart.reduce((a, i) => a + i.qty, 0);

  return (
    <div className="min-h-screen relative overflow-x-clip pt-20 sm:pt-24 pb-28 md:pb-12 px-3 sm:px-6">
      {/* RESPONSIVE TOP NAVBAR (Fixed Kidcore Pill Bar) */}
      {role === "buyer" && (
        <nav
          aria-label="Navigasi utama"
          className="fixed top-3 left-1/2 -translate-x-1/2 w-[calc(100%-24px)] max-w-[840px] z-40 bg-white/95 backdrop-blur-md border-2 border-pinkbrand shadow-sticker rounded-full px-3 sm:px-4 py-2 flex items-center justify-between gap-2"
        >
          {/* Left: Brand Pill */}
          <button
            type="button"
            onClick={() => switchTab("home")}
            className="inline-flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-full bg-butter/80 border border-line hover:bg-butter transition flex-none"
          >
            <img
              src={`${import.meta.env.BASE_URL}images/avatar.jpg`}
              alt="Aiyselle"
              className="w-7 h-7 rounded-full object-cover border-2 border-white shadow-sm"
            />
            <span className="font-display font-extrabold text-sm text-ink tracking-tight">
              aiyselle
            </span>
            <span className="w-2 h-2 rounded-full bg-[#38b000] animate-pulse" title="Open slot" />
          </button>

          {/* Center: Desktop/Tablet Horizontal Pills */}
          <div className="hidden sm:flex items-center gap-1">
            {CARRD_TABS.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={(e) => {
                    switchTab(tab.key);
                    burstHearts(e.currentTarget, 4);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold transition active:translate-y-0.5 whitespace-nowrap ${
                    active
                      ? "bg-pinksoft text-pinkdeep border-2 border-pinkbrand shadow-sm"
                      : "text-ink/80 hover:bg-pinkpale hover:text-pinkdeep border-2 border-transparent"
                  }`}
                >
                  <CustomEmoji name={tab.emoji} className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Right: Order Button */}
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-gradient-to-r from-pinkdeep to-pinkbrand text-white border-2 border-white shadow-sticker hover:brightness-105 active:translate-y-0.5 transition flex-none"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>order</span>
            <span
              key={cartCount}
              className="bg-white text-pinkdeep text-[10px] font-extrabold min-w-[18px] h-[18px] px-1 rounded-full inline-grid place-items-center animate-pulseBadge"
            >
              {cartCount}
            </span>
          </button>
        </nav>
      )}

      {/* CENTERED KIDCORE CARRD WINDOW */}
      <main className="relative z-10 max-w-[840px] mx-auto bg-[#fffbfd] rounded-[34px] border-[3px] border-white ring-2 ring-pinkbrand/60 shadow-carrd overflow-hidden">
        <Hero />

        {role === "buyer" ? (
          <div className="px-4 sm:px-8 pb-8 pt-2">
            {/* PAGE 1: HOME */}
            {activeTab === "home" && (
              <div className="animate-popIn space-y-6">
                <div className="flex items-center justify-center gap-3 text-pinkbrand">
                  <span className="h-0.5 flex-1 border-t-2 border-dashed border-line" />
                  <CustomEmoji name="flower" className="w-4 h-4" />
                  <span className="text-xs font-bold tracking-wide text-pinkdeep">
                    mau ngapain nih?
                  </span>
                  <CustomEmoji name="flower" className="w-4 h-4" />
                  <span className="h-0.5 flex-1 border-t-2 border-dashed border-line" />
                </div>

                {/* Kidcore Carrd Stacked Action Buttons */}
                <div className="flex flex-col gap-3.5 max-w-[560px] mx-auto">
                  {[
                    {
                      tab: "paket",
                      emoji: "store",
                      bg: "bg-pinksoft",
                      title: "pilih paket web lucu~",
                      sub: "web toko, bio link, landing page, undangan digital",
                    },
                    {
                      tab: "track",
                      emoji: "rocket",
                      bg: "bg-sky",
                      title: "kepoin progres web buyer",
                      sub: "pantau web bebew, ane, cici & orderanmu secara live",
                    },
                    {
                      tab: "karya",
                      emoji: "sparkle",
                      bg: "bg-butter",
                      title: "lihat hasil karya gemes",
                      sub: "contoh website yang udah jadi (bisa preview hp & pc)",
                    },
                    {
                      tab: "reviews",
                      emoji: "mail",
                      bg: "bg-lilac",
                      title: "ulasan member & tanya jawab",
                      sub: "baca cerita buyer lain atau tulis reviewmu secara live",
                    },
                  ].map((item) => (
                    <button
                      key={item.tab}
                      type="button"
                      onClick={(e) => {
                        burstHearts(e.currentTarget, 6);
                        switchTab(item.tab);
                      }}
                      className="w-full text-left bg-white hover:bg-pinkpale border-2 border-line hover:border-pinkdeep rounded-3xl p-4 flex items-center justify-between gap-3 shadow-sticker hover:-translate-y-0.5 hover:shadow-cardHover active:translate-y-0.5 transition-all group"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className={`w-11 h-11 rounded-2xl ${item.bg} border-2 border-white shadow-sm grid place-items-center flex-none group-hover:scale-105 group-hover:-rotate-3 transition`}>
                          <CustomEmoji name={item.emoji} className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-display font-bold text-base text-ink group-hover:text-pinkdeep transition truncate">
                            {item.title}
                          </div>
                          <div className="text-xs font-semibold text-inksoft truncate">
                            {item.sub}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-pinkdeep group-hover:translate-x-1 transition flex-none" />
                    </button>
                  ))}
                </div>

                {/* Quick Social Links */}
                <div className="flex justify-center gap-2.5 flex-wrap pt-2">
                  <a
                    href="https://whatsapp.com/channel/0029VbAOnRWGuflq2DqCZE2F"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold text-xs hover:-translate-y-0.5 transition"
                  >
                    <Send className="w-3.5 h-3.5" /> WhatsApp Channel
                  </a>
                  <a
                    href="https://t.me/aiyselleproofs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-rose-200 text-ink font-bold text-xs hover:border-pinkdeep hover:text-pinkdeep hover:-translate-y-0.5 transition"
                  >
                    <Send className="w-3.5 h-3.5" /> Telegram
                  </a>
                  <a
                    href="https://x.com/fairyiellea"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-rose-200 text-ink font-bold text-xs hover:border-pinkdeep hover:text-pinkdeep hover:-translate-y-0.5 transition"
                  >
                    𝕏 @fairyiellea
                  </a>
                </div>
              </div>
            )}

            {/* PAGE 2: PAKET WEB */}
            {activeTab === "paket" && (
              <div className="animate-popIn">
                <CatalogSection
                  products={products}
                  selection={selection}
                  onSelectPlan={handleSelectPlan}
                  onSelectDuration={handleSelectDuration}
                  onAddToCart={(p) => {
                    handleAddToCart(p);
                  }}
                />
                <div className="mt-6 text-center">
                  <button
                    type="button"
                    onClick={() => setCartOpen(true)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-pinkdeep to-pink-400 text-white font-bold text-sm shadow-glow hover:brightness-105 transition"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Buka Form Order ({cartCount})
                  </button>
                </div>
              </div>
            )}

            {/* PAGE 3: TRACK WEB */}
            {activeTab === "track" && (
              <div className="animate-popIn -mt-12">
                <OrderTracker
                  orders={orders}
                  trackedOrderId={trackedOrderId}
                  onTrackChange={setTrackedOrderId}
                />
              </div>
            )}

            {/* PAGE 4: KARYA */}
            {activeTab === "karya" && (
              <div className="animate-popIn -mt-12">
                <KaryaGallery karyaList={karyaList} onRequestCustom={handleRequestCustom} />
              </div>
            )}

            {/* PAGE 5: REVIEWS & FAQ */}
            {activeTab === "reviews" && (
              <div className="animate-popIn -mt-12">
                <TestimonialsSection
                  testimonials={testimonials}
                  orders={orders}
                  onAddTestimonial={(newT) => setTestimonials((prev) => [newT, ...prev])}
                  toast={toast}
                />
                <HowToAndFaq />
              </div>
            )}
          </div>
        ) : (
          <div className="px-4 sm:px-8 pb-8">
            <AdminDashboard
              products={products}
              setProducts={setProducts}
              orders={orders}
              setOrders={setOrders}
              karyaList={karyaList}
              setKaryaList={setKaryaList}
              testimonials={testimonials}
              setTestimonials={setTestimonials}
              onResetCatalog={() => {
                setProducts(DEFAULT_PRODUCTS);
                setSelection({});
                setCart([]);
                toast("Paket website dikembalikan ke contoh awal");
              }}
              onExit={() => {
                setRole("buyer");
                toast("Kembali ke halaman buyer");
              }}
              toast={toast}
            />
          </div>
        )}

        {/* Carrd Footer */}
        <footer className="px-6 py-6 bg-rose-50/50 border-t border-rose-100 text-center text-inksoft font-medium text-xs leading-relaxed">
          <div className="inline-flex items-center gap-1.5 font-display font-bold text-ink text-sm mb-1">
            <CustomEmoji name="heart" className="w-3.5 h-3.5" />
            Aiyselle Web Studio
            <CustomEmoji name="heart" className="w-3.5 h-3.5" />
          </div>
          <div>Open slot 08.00 – 23.00 WIB · Custom Website &amp; Live Tracker</div>
          <div className="mt-2">
            <button
              type="button"
              onClick={() => (role === "admin" ? setRole("buyer") : setPassOpen(true))}
              className="text-inksoft/50 hover:text-pinkdeep text-[11px] font-semibold px-3 py-1 transition"
            >
              admin
            </button>
          </div>
        </footer>
      </main>

      {/* MOBILE BOTTOM APP DOCK (< sm) */}
      {role === "buyer" && (
        <nav
          aria-label="Navigasi mobile"
          className="sm:hidden fixed bottom-3 left-3 right-3 z-40 bg-white/95 backdrop-blur-xl border-2 border-rose-200/90 shadow-[0_10px_30px_-6px_rgba(225,29,116,0.25)] rounded-2xl p-1.5 grid grid-cols-5 gap-1"
        >
          {CARRD_TABS.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={(e) => {
                  switchTab(tab.key);
                  burstHearts(e.currentTarget, 4);
                }}
                className={`flex flex-col items-center justify-center gap-0.5 py-2 px-1 rounded-xl text-[10px] font-bold transition active:scale-95 ${
                  active
                    ? "bg-gradient-to-b from-rose-100 to-pink-100 text-pinkdeep border border-rose-300 shadow-sm"
                    : "text-ink/75 hover:bg-rose-50 hover:text-pinkdeep border border-transparent"
                }`}
              >
                <CustomEmoji name={tab.emoji} className="w-4 h-4" />
                <span className="truncate max-w-full">{tab.shortLabel}</span>
              </button>
            );
          })}
        </nav>
      )}

      {/* Slide-over Order Drawer */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-sm flex justify-end"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCartOpen(false);
          }}
        >
          <div className="w-full max-w-[400px] h-full bg-[#fff9fc] p-5 overflow-y-auto nice-scroll shadow-2xl animate-popIn relative">
            <button
              type="button"
              onClick={() => setCartOpen(false)}
              aria-label="Tutup drawer order"
              className="absolute right-4 top-4 w-9 h-9 rounded-full bg-rose-50 text-ink grid place-items-center hover:bg-rose-100 hover:text-pinkdeep transition z-10"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="pt-2">
              <CartPanel
                cart={cart}
                form={form}
                setForm={setForm}
                onInc={(idx) =>
                  setCart((prev) =>
                    prev.map((item, i) => (i === idx ? { ...item, qty: item.qty + 1 } : item))
                  )
                }
                onDec={(idx) =>
                  setCart((prev) =>
                    prev
                      .map((item, i) => (i === idx ? { ...item, qty: item.qty - 1 } : item))
                      .filter((item) => item.qty > 0)
                  )
                }
                onRemove={(idx) => {
                  const removed = cart[idx];
                  setCart((prev) => prev.filter((_, i) => i !== idx));
                  if (removed) toast(`${removed.name} dihapus`);
                }}
                onCreateOrder={handleCreateOrder}
                onCopyOrder={handleCopyOrder}
                noteRef={noteRef}
              />
            </div>
          </div>
        </div>
      )}

      {/* Pass Modal */}
      <PassModal
        open={passOpen}
        onClose={() => setPassOpen(false)}
        onSuccess={() => {
          setPassOpen(false);
          setRole("admin");
          rainHearts();
          toast("Selamat datang di Dashboard Admin");
        }}
      />

      {/* Toast */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed left-1/2 bottom-20 md:bottom-6 z-[90] -translate-x-1/2 bg-ink text-white font-semibold text-xs sm:text-sm px-5 py-3 rounded-2xl shadow-xl transition-all duration-300 max-w-[calc(100vw-32px)] text-center ${
          toastShow
            ? "translate-y-0 opacity-100 visible"
            : "translate-y-20 opacity-0 invisible"
        }`}
      >
        {toastMsg}
      </div>
    </div>
  );
}
