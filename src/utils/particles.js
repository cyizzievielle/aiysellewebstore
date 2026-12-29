const CUSTOM_PARTICLE_SVGS = [
  `<svg viewBox="0 0 24 24" width="20" height="20"><path d="M12 20.6c-.4 0-.8-.15-1.1-.43C6.1 15.8 3 12.95 3 9.2 3 6.3 5.25 4 8.1 4c1.6 0 3.1.76 3.9 1.95C12.8 4.76 14.3 4 15.9 4 18.75 4 21 6.3 21 9.2c0 3.75-3.1 6.6-7.9 10.97-.3.28-.7.43-1.1.43Z" fill="#f472b6"/></svg>`,
  `<svg viewBox="0 0 24 24" width="20" height="20"><path d="M12 2l2.1 6.4L20.5 10.5l-6.4 2.1L12 19l-2.1-6.4L3.5 10.5l6.4-2.1L12 2Z" fill="#a855f7"/></svg>`,
  `<svg viewBox="0 0 24 24" width="20" height="20"><path d="M12 3l2.6 5.4 5.9.9-4.3 4.2 1 5.9L12 16.6l-5.2 2.8 1-5.9-4.3-4.2 5.9-.9L12 3Z" fill="#fbbf24"/></svg>`,
  `<svg viewBox="0 0 24 24" width="20" height="20"><circle cx="12" cy="6.5" r="3" fill="#f9a8d4"/><circle cx="17.2" cy="10.3" r="3" fill="#f9a8d4"/><circle cx="15.2" cy="16.3" r="3" fill="#f9a8d4"/><circle cx="8.8" cy="16.3" r="3" fill="#f9a8d4"/><circle cx="6.8" cy="10.3" r="3" fill="#f9a8d4"/><circle cx="12" cy="12" r="2.5" fill="#fde047"/></svg>`,
];

export function burstHearts(sourceEl, count = 10) {
  if (!sourceEl || typeof window === "undefined") return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const r = sourceEl.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "heart-particle";
    el.innerHTML = CUSTOM_PARTICLE_SVGS[Math.floor(Math.random() * CUSTOM_PARTICLE_SVGS.length)];
    el.style.left = `${cx}px`;
    el.style.top = `${cy}px`;
    el.style.setProperty("--dx", `${Math.random() * 240 - 120}px`);
    el.style.setProperty("--dy", `${-(70 + Math.random() * 180)}px`);
    el.style.setProperty("--rot", `${Math.random() * 160 - 80}deg`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1000);
  }
}

export function rainHearts() {
  if (typeof window === "undefined") return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < 20; i++) {
    const el = document.createElement("span");
    el.className = "heart-particle";
    el.innerHTML = CUSTOM_PARTICLE_SVGS[Math.floor(Math.random() * CUSTOM_PARTICLE_SVGS.length)];
    el.style.left = `${Math.random() * 96 + 2}vw`;
    el.style.top = `${72 + Math.random() * 22}vh`;
    el.style.setProperty("--dx", `${Math.random() * 120 - 60}px`);
    el.style.setProperty("--dy", `${-(240 + Math.random() * 320)}px`);
    el.style.setProperty("--rot", `${Math.random() * 180 - 90}deg`);
    el.style.animationDuration = `${1.1 + Math.random() * 0.7}s`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1900);
  }
}
