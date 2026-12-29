import { ChevronDown, Globe, FileText, Activity, Rocket } from "lucide-react";

export default function HowToAndFaq() {
  const steps = [
    { n: "01", Icon: Globe, title: "pilih paket / karya", desc: "pilih paket web yang kamu suka atau intip inspirasinya di galeri karya~" },
    { n: "02", Icon: FileText, title: "ceritain konsepnya", desc: "pilih tipe web, estimasi jadi, terus tulis warna/fitur impianmu." },
    { n: "03", Icon: Activity, title: "pantau live tracker", desc: "dapat kode WEB-xxx biar bisa kepoin progres bikinnya kapan aja." },
    { n: "04", Icon: Rocket, title: "web jadi & live!", desc: "habis dicek bareng & oke, websitenya langsung siap dipakai jualan~" },
  ];

  const faqs = [
    {
      q: "bisa bikin web apa aja di sini?",
      a: "bisa bikin web toko & katalog yang nyambung ke wa, bio link aesthetic, landing page produk, undangan digital pastel, sampai web custom lucu pakai react + tailwind.",
    },
    {
      q: "gimana cara cek progres web aku?",
      a: "tinggal masuk ke tab track web terus klik kartu namamu atau ketik kode ordernya (misal WEB-102). kelihatan deh lagi di tahap apa~",
    },
    {
      q: "boleh request desain mirip yang di galeri karya?",
      a: 'boleh banget! tinggal klik karya yang kamu suka di tab karya, terus pencet tombol "mau web gemes kayak gini" buat langsung ngisi form ordernya.',
    },
    {
      q: "kalau ada yang mau diubah dikit, bisa revisi gak?",
      a: "bisa dong~ tiap pembuatan web udah termasuk free revisi minor biar tampilannya beneran pas di hp maupun laptop.",
    },
  ];

  return (
    <>
      <section id="caraOrder" className="mt-12 scroll-mt-24" aria-label="Cara order website">
        <h2 className="font-display text-2xl font-bold text-ink tracking-tight mb-4">
          cara pesannya gampang banget~
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {steps.map((s) => {
            const IconComp = s.Icon;
            return (
              <div
                key={s.n}
                className="glass-panel rounded-3xl p-4 hover:-translate-y-1 transition"
              >
                <div className="flex items-center justify-between mb-2.5">
                  <div className="w-9 h-9 rounded-2xl bg-pinksoft text-pinkdeep grid place-items-center border border-line">
                    <IconComp className="w-4 h-4" />
                  </div>
                  <span className="font-display text-xl font-bold text-pinkbrand">
                    {s.n}
                  </span>
                </div>
                <h3 className="font-display font-bold text-sm sm:text-base text-ink mb-1">
                  {s.title}
                </h3>
                <p className="text-inksoft text-xs font-medium leading-relaxed">
                  {s.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-10" aria-label="Tanya jawab website">
        <h2 className="font-display text-2xl font-bold text-ink tracking-tight mb-4">
          tanya-tanya santai~
        </h2>
        <div className="flex flex-col gap-2.5">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="faq glass-panel rounded-2xl px-5 py-1 group"
            >
              <summary className="cursor-pointer font-bold text-xs sm:text-sm text-ink py-3.5 list-none flex justify-between items-center gap-3">
                {f.q}
                <ChevronDown className="w-4 h-4 text-pinkdeep flex-none transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="pb-4 text-inksoft font-medium text-xs sm:text-sm leading-relaxed">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
