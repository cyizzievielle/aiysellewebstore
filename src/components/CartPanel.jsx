import { ShoppingBag, Trash2, Plus, Minus, Copy, Send, Activity } from "lucide-react";
import { burstHearts } from "../utils/particles";

export default function CartPanel({
  cart,
  form,
  setForm,
  onInc,
  onDec,
  onRemove,
  onCreateOrder,
  onCopyOrder,
  noteRef,
}) {
  const count = cart.reduce((a, i) => a + i.qty, 0);

  return (
    <aside
      id="order"
      aria-label="Order website"
      className="glass-panel rounded-3xl p-5 lg:sticky lg:top-24 scroll-mt-24"
    >
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-display text-lg font-bold text-ink flex items-center gap-2">
          <ShoppingBag className="w-5 h-5 text-pinkdeep" />
          orderan web kamu
        </h2>
        <span
          key={count}
          className="bg-pinkdeep text-white text-xs font-bold min-w-[24px] h-6 rounded-full inline-grid place-items-center px-2 animate-pulseBadge"
        >
          {count}
        </span>
      </div>

      <div className="my-3 flex flex-col gap-2 max-h-[260px] overflow-y-auto pr-1 nice-scroll">
        {!cart.length ? (
          <div className="text-center text-inksoft font-medium py-6 px-3 border border-line bg-pinkpale rounded-2xl text-xs leading-relaxed">
            keranjang ordernya masih kosong~
            <br />
            pilih paket web lucu dulu atau tulis requestmu di bawah ya!
          </div>
        ) : (
          cart.map((item, idx) => (
            <div
              key={item.key}
              className="bg-white/90 border border-rose-100 rounded-2xl p-3 animate-popIn shadow-sm"
            >
              <div className="flex justify-between gap-2 items-start">
                <div>
                  <div className="font-bold text-xs sm:text-sm text-ink">{item.name}</div>
                  <div className="text-[11px] text-inksoft font-medium mt-0.5">
                    {item.plan} · est. {item.duration}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onRemove(idx)}
                  aria-label={`Hapus ${item.name}`}
                  className="text-inksoft hover:text-pinkdeep p-1 rounded-lg hover:bg-rose-50 transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="flex items-center justify-between mt-2.5">
                <div className="inline-flex items-center gap-1 bg-rose-50/70 border border-rose-100 rounded-lg p-0.5">
                  <button
                    type="button"
                    onClick={() => onDec(idx)}
                    aria-label="Kurangi jumlah"
                    className="w-6 h-6 rounded-md bg-white text-ink grid place-items-center hover:text-pinkdeep transition"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="min-w-[20px] text-center font-bold text-xs">
                    {item.qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => onInc(idx)}
                    aria-label="Tambah jumlah"
                    className="w-6 h-6 rounded-md bg-white text-ink grid place-items-center hover:text-pinkdeep transition"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
                <div className="font-display text-base font-extrabold text-pinkdeep">
                  {item.price}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="flex justify-between items-center py-3 border-t border-rose-100 font-bold text-sm">
        <span className="text-inksoft">total estimasi</span>
        <span className="font-display text-xl font-bold text-pinkdeep">xxx</span>
      </div>

      <form className="flex flex-col gap-2.5 mt-1" autoComplete="off">
        <label className="text-xs font-semibold text-inksoft flex flex-col gap-1">
          nama / panggilan kamu
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="misal: cisaa"
            className="border border-line rounded-2xl px-3.5 py-2 text-sm font-medium text-ink bg-white/90 placeholder:text-inksoft/50 focus:border-pinkdeep focus:bg-white transition"
          />
        </label>
        <label className="text-xs font-semibold text-inksoft flex flex-col gap-1">
          kontak aktif (wa / tele / x)
          <input
            type="text"
            value={form.contact}
            onChange={(e) => setForm({ ...form, contact: e.target.value })}
            placeholder="nomor wa atau username"
            className="border border-line rounded-2xl px-3.5 py-2 text-sm font-medium text-ink bg-white/90 placeholder:text-inksoft/50 focus:border-pinkdeep focus:bg-white transition"
          />
        </label>
        <label className="text-xs font-semibold text-inksoft flex flex-col gap-1">
          ceritain maunya gimana~
          <textarea
            ref={noteRef}
            rows={2}
            value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })}
            placeholder="misal: mau warna pink pastel, soft, imut & ada track ordernya"
            className="border border-line rounded-2xl px-3.5 py-2 text-sm font-medium text-ink bg-white/90 placeholder:text-inksoft/50 focus:border-pinkdeep focus:bg-white transition resize-y"
          />
        </label>
      </form>

      <div className="flex flex-col gap-2 mt-4">
        <button
          type="button"
          onClick={(e) => {
            burstHearts(e.currentTarget, 12);
            onCreateOrder();
          }}
          className="w-full h-11 px-4 rounded-full bg-pinksoft border border-line text-pinkdeep font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 hover:bg-rose-100 active:scale-95 transition shadow-sm"
        >
          <Activity className="w-4 h-4" />
          buat order &amp; pantau live
        </button>
        <button
          type="button"
          onClick={onCopyOrder}
          className="w-full h-11 px-4 rounded-full bg-gradient-to-r from-pinkdeep to-pinkbrand text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 hover:brightness-105 active:scale-95 transition shadow-glow"
        >
          <Copy className="w-4 h-4" />
          salin format order
        </button>
        <div className="grid grid-cols-3 gap-1.5 pt-1">
          <a
            className="inline-flex items-center justify-center gap-1 h-9 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 font-bold text-xs hover:bg-emerald-100 transition"
            href="https://whatsapp.com/channel/0029VbAOnRWGuflq2DqCZE2F"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Send className="w-3 h-3" /> WA
          </a>
          <a
            className="inline-flex items-center justify-center gap-1 h-9 rounded-xl border border-rose-200 bg-white text-ink font-bold text-xs hover:border-pinkdeep hover:text-pinkdeep transition"
            href="https://t.me/aiyselleproofs"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Send className="w-3 h-3" /> Tele
          </a>
          <a
            className="inline-flex items-center justify-center gap-1 h-9 rounded-xl border border-rose-200 bg-white text-ink font-bold text-xs hover:border-pinkdeep hover:text-pinkdeep transition"
            href="https://x.com/fairyiellea"
            target="_blank"
            rel="noopener noreferrer"
          >
            𝕏 X
          </a>
        </div>
      </div>
    </aside>
  );
}
