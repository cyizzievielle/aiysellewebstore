import { useState, useEffect, useRef } from "react";
import { Lock } from "lucide-react";
import { ADMIN_PASS } from "../data/storeData";

export default function PassModal({ open, onClose, onSuccess }) {
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setPass("");
      setError("");
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (pass.trim() === ADMIN_PASS) {
      onSuccess();
    } else {
      setShake(false);
      setTimeout(() => setShake(true), 10);
      setError("Sandi salah. Coba lagi (demo: 1234)");
      setPass("");
      inputRef.current?.focus();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-md flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="passTitle"
        className={`bg-white/95 backdrop-blur-xl border border-white rounded-3xl p-7 w-full max-w-[380px] text-center shadow-2xl animate-popIn ${
          shake ? "animate-shakeX" : ""
        }`}
      >
        <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-50 text-pinkdeep grid place-items-center border border-rose-100">
          <Lock className="w-6 h-6" />
        </div>
        <h2
          id="passTitle"
          className="font-display text-2xl font-extrabold text-ink mt-3 mb-1"
        >
          Dashboard Admin
        </h2>
        <p className="text-inksoft font-medium text-xs sm:text-sm">
          Masukkan sandi admin untuk kelola order &amp; karya.
          <br />
          Sandi demo: <b>1234</b>
        </p>
        <form onSubmit={handleSubmit} autoComplete="off">
          <input
            ref={inputRef}
            type="password"
            inputMode="numeric"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
            placeholder="••••"
            aria-label="Sandi dashboard admin"
            maxLength={12}
            className="w-full my-4 border border-rose-200 rounded-2xl px-4 py-3 text-lg font-extrabold text-center tracking-[.35em] text-ink bg-rose-50/50 focus:border-pinkdeep focus:bg-white transition"
          />
          <div className="text-rose-600 font-bold text-xs min-h-[1.2em]" role="alert">
            {error}
          </div>
          <div className="flex gap-2.5 mt-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-11 rounded-xl border border-rose-200 bg-white text-ink font-bold text-sm hover:bg-rose-50 transition"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 h-11 rounded-xl bg-gradient-to-r from-pinkdeep to-pink-500 text-white font-bold text-sm shadow-glow transition"
            >
              Masuk
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
