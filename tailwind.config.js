/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Core Digital & Marketing Palette
        brand: {
          primary: '#0284C7',      // Sky Blue (คำว่า Brain, หัวข้อสำคัญ, ไอคอนหลัก)
          secondary: '#0EA5E9',    // Bright Cyan-Blue (Ambient Glow, ไฮไลต์จุดขาย)
          navy: '#0F172A',         // Deep Slate Navy (คำว่า Next, พาดหัวหลัก, ข้อความ)
          line: '#06C755',         // LINE Emerald Green (ปุ่ม CTA ทักไลน์, กล่องแชต)
          white: '#FFFFFF',        // Crisp White (พื้นหลังหลัก)
          surface: '#F8FAFC',      // Slate Tint (พื้นหลังการ์ด / Section สลับ)
        },
        // Corporate Apparel & Uniform Palette
        apparel: {
          navy: '#1B2436',         // Deep Navy (สีผ้าหลักเสื้อฮู้ดดี้, โปโล, เบลเซอร์)
          teal: '#17A2B8',         // Teal Cyan (ขลิบปกเสื้อ, ปลายแขน, งานปักโหนด)
          blue: '#0084D1',         // Bright Blue (งานปักคำว่า Brain)
          backdrop: '#F4F6F8',     // Studio Off-White (พื้นหลังเอกสารสเปก)
        },
      },
      fontFamily: {
        // ฟอนต์พาดหัวและภาษาไทย (Prompt)
        heading: ['var(--font-prompt)', 'Prompt', 'sans-serif'],
        // ฟอนต์เนื้อหาภาษาอังกฤษและตัวเลข UI (Inter)
        body: ['var(--font-inter)', 'Inter', 'var(--font-prompt)', 'Prompt', 'sans-serif'],
        sans: ['var(--font-inter)', 'Inter', 'var(--font-prompt)', 'Prompt', 'sans-serif'],
      },
      boxShadow: {
        'brand-glow': '0 0 40px -10px rgba(14, 165, 233, 0.25)',
      },
    },
  },
  plugins: [],
};
