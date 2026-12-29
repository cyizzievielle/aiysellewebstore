/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pinkbrand: '#ff8fb8',
        pinkdeep: '#e7548c',
        pinksoft: '#ffd6e7',
        pinkpale: '#fff2f7',
        ink: '#6b2d47',
        inksoft: '#9a5a74',
        mint: '#b8e994',
        butter: '#fff3b0',
        sky: '#bae6fd',
        lilac: '#e9d5ff',
        line: '#ffc2dc',
      },
      fontFamily: {
        display: ['"Baloo 2"', 'Quicksand', 'sans-serif'],
        body: ['Quicksand', 'system-ui', 'sans-serif'],
        sans: ['Quicksand', 'system-ui', 'sans-serif'],
        hand: ['Caveat', 'cursive'],
      },
      boxShadow: {
        carrd: '0 10px 0 0 #ffc2dc, 0 22px 45px -10px rgba(231, 84, 140, 0.22)',
        sticker: '0 4px 0 0 #ffc2dc',
        stickerPink: '0 4px 0 0 #d63c77',
        glow: '0 8px 20px rgba(231, 84, 140, 0.28)',
        cardHover: '0 8px 0 0 #ffb3d1, 0 16px 30px -8px rgba(231, 84, 140, 0.22)',
      },
      keyframes: {
        bob: {
          '0%, 100%': { transform: 'translateY(0px) rotate(-1deg)' },
          '50%': { transform: 'translateY(-6px) rotate(1.5deg)' },
        },
        popIn: {
          '0%': { opacity: '0', transform: 'translateY(10px) scale(.97)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        pulseBadge: {
          '0%': { transform: 'scale(1)' },
          '40%': { transform: 'scale(1.35) rotate(-8deg)' },
          '100%': { transform: 'scale(1)' },
        },
        shimmerSweep: {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(220%)' },
        },
        shakeX: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-8px)' },
          '40%': { transform: 'translateX(8px)' },
          '60%': { transform: 'translateX(-5px)' },
          '80%': { transform: 'translateX(5px)' },
        },
      },
      animation: {
        bob: 'bob 3.4s ease-in-out infinite',
        popIn: 'popIn .35s cubic-bezier(.16,1,.3,1) both',
        pulseBadge: 'pulseBadge .4s ease',
        shimmerSweep: 'shimmerSweep 2.4s infinite',
        shakeX: 'shakeX .4s ease',
      },
    },
  },
  plugins: [],
}
