import CustomEmoji from "./CustomEmoji";

export default function Hero() {
  return (
    <header className="relative">
      {/* Cute Browser Window Top Bar (Kidcore Carrd Signature) */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-gradient-to-r from-[#ffd6e7] via-[#fff3b0] to-[#bae6fd] border-b-2 border-line">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-[#ff8fb8] border border-white shadow-sm" />
          <span className="w-3 h-3 rounded-full bg-[#fde047] border border-white shadow-sm" />
          <span className="w-3 h-3 rounded-full bg-[#86efac] border border-white shadow-sm" />
        </div>
        <div className="bg-white/90 border border-line rounded-full px-3.5 py-0.5 text-[11px] font-bold text-inksoft shadow-sm">
          aiyselle.carrd ♡
        </div>
        <div className="flex items-center gap-1">
          <CustomEmoji name="sparkle" className="w-4 h-4" />
        </div>
      </div>

      {/* Banner */}
      <div className="relative h-40 sm:h-52 overflow-hidden border-b-2 border-dashed border-line">
        <img
          className="block w-full h-full object-cover"
          src={`${import.meta.env.BASE_URL}images/banner.jpg`}
          alt="Banner Aiyselle Web Studio"
        />
      </div>

      {/* Centered Kidcore Profile Box */}
      <div className="relative -mt-14 px-5 sm:px-8 pb-6 text-center flex flex-col items-center">
        <div className="relative inline-block animate-bob">
          <div className="p-1.5 rounded-full bg-white border-2 border-pinkbrand shadow-sticker">
            <img
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover"
              src={`${import.meta.env.BASE_URL}images/avatar.jpg`}
              alt="Avatar Aiyselle Web Studio"
            />
          </div>
          <span className="absolute -bottom-1 -right-1 inline-flex items-center gap-1 bg-[#c7f9cc] border-2 border-white rounded-full px-2.5 py-0.5 text-[11px] font-extrabold text-[#2f6b3c] shadow-sm -rotate-3">
            <span className="w-2 h-2 rounded-full bg-[#38b000] animate-pulse" />
            open!
          </span>
        </div>

        <div className="mt-3 inline-flex items-center gap-1.5 bg-pinksoft text-pinkdeep font-bold text-xs px-3.5 py-1 rounded-full border border-pinkbrand/60 shadow-sm">
          <CustomEmoji name="sparkle" className="w-3.5 h-3.5" />
          aiyselle web studio
          <CustomEmoji name="heart" className="w-3.5 h-3.5" />
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-ink mt-2.5 tracking-tight">
          bikin web{" "}
          <span className="bg-gradient-to-r from-pinkdeep to-pinkbrand bg-clip-text text-transparent">
            lucu &amp; gemes!
          </span>
        </h1>

        <p className="text-inksoft font-semibold max-w-[44ch] text-xs sm:text-sm mt-1.5 leading-relaxed">
          web toko, bio link, landing page &amp; live track proses buyer~
        </p>

        {/* Kidcore Multi-Color Candy Pills */}
        <div className="flex flex-wrap justify-center gap-2 mt-3.5">
          <span className="inline-flex items-center gap-1.5 bg-pinksoft border-2 border-white rounded-full px-3 py-1 text-[11px] font-bold text-pinkdeep shadow-sm">
            <CustomEmoji name="flower" className="w-3.5 h-3.5" />
            est. 1–4 hari
          </span>
          <span className="inline-flex items-center gap-1.5 bg-sky border-2 border-white rounded-full px-3 py-1 text-[11px] font-bold text-[#1e5b82] shadow-sm">
            <CustomEmoji name="phone" className="w-3.5 h-3.5" />
            rapi di hp &amp; pc
          </span>
          <span className="inline-flex items-center gap-1.5 bg-lilac border-2 border-white rounded-full px-3 py-1 text-[11px] font-bold text-[#5b21b6] shadow-sm">
            <CustomEmoji name="heart" className="w-3.5 h-3.5" />
            free revisi gemes
          </span>
        </div>
      </div>
    </header>
  );
}
