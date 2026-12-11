# Prompt ทำสื่อด้วย AI สร้างภาพ (Nano Banana ฯลฯ) — Next Brain

อัปเดต 11 ธ.ค. 2026 · ใช้คู่กับเอกสารแบรนด์และ BUSINESS_LOG

## แบ่งงาน (11 ธ.ค.)
- **ภาพที่มีตัวหนังสือไทยเยอะ** (โพสต์ขาย ปก ภาพประกาศ) → ให้ Claude ทำเป็น HTML แล้วเรนเดอร์ PNG (ตัวอักษรถูก 100% ใช้โลโก้จริง) — ต้นแบบ `marketing/post-booking.html`
- **AI สร้างภาพ** → ใช้ทำพื้นหลัง/ภาพประกอบ "ไม่มีตัวหนังสือ" แล้วเอามาวางข้อความทีหลัง · ภาพแรกที่ลองด้วย Nano Banana ออกมาเป็นภาษาอังกฤษ ชื่อแบรนด์มั่ว ("ShopSync") ตารางซ้ำ

## วิธีใช้
1. แนบรูปโลโก้จริง `NextBrain-profile-icon.png` ไปทุกครั้ง (อย่าให้ AI วาดโลโก้เอง — มันจะวาดเป็นรูปสมอง ซึ่งไม่ใช่โลโก้เรา)
2. วาง **บล็อกแบรนด์** ไว้บนสุด แล้วต่อด้วย prompt ของชิ้นงาน
3. ได้ภาพแล้ว เช็กตามเช็กลิสต์ท้ายไฟล์ก่อนโพสต์ทุกครั้ง

## บล็อกแบรนด์ (วางทุกครั้ง)
```
BRAND: "Next Brain" — a LINE booking assistant for small Thai appointment shops (nail salons, barbers, spas). Tagline: "จองคิวบน LINE".
LOGO: use ONLY the attached logo image exactly as given (a teal-blue node/network icon). Do not draw any other logo, brain icon, or robot.
STYLE: clean, bright, friendly, modern Thai small-business feel. White / very light sky-blue background with soft wave shapes. Rounded cards, soft shadows, lots of empty space. Flat 3D icons. Not futuristic, not corporate, not "AI tech".
COLORS: navy #0f172a for headlines, blue #0284c7 and teal #14b8a6 as accents, one green #06c755 button only for the call to action.
FONT: Thai rounded sans-serif similar to "Prompt", bold headlines. Every Thai character must be spelled exactly as written in quotes — no extra or missing vowels or tone marks.
TEXT RULES: use only the exact text I give in quotes, nothing else. No English slogans.
DO NOT INCLUDE: the words "AI", "24/7", "24 ชม.", "2 วินาที", "ฟรี", clinic/dental/medical imagery, doctors, robots, LINE logos or LINE brand marks, star ratings, reviews, customer counts or any numbers I did not give, real brand names, real people's faces.
```

## A. โพสต์ FB/IG สี่เหลี่ยม 1:1 (1080×1080) — แนะนำบริการ
```
Square 1080x1080 social post.
Headline (large, navy): "ลูกค้าจองคิวใน LINE ได้เอง"
Sub-line: "คิวไม่ชน · ลงชีตของร้าน"
Visual: a smartphone showing a simple chat — customer bubble "ขอจองทาสีเจล เสาร์ 14:00" and shop reply bubble "คิวว่างค่ะ บันทึกแล้ว ✓" — next to a small spreadsheet card with one new highlighted row. Small nail polish and scissors icons as decoration.
Bottom center: green pill button "ทักไลน์ได้เลย" with a plain white chat-bubble icon (not the LINE logo).
Logo small at top-left.
```

## B. โพสต์ FB แนวตั้ง 4:5 (1080×1350) — ปัญหา → ทางแก้
```
Vertical 1080x1350 post, two halves.
Top half (soft gray, slightly messy): a nail technician's hands busy working, a phone beside her buzzing with many unread chat bubbles. Text: "ทำเล็บอยู่ ตอบแชตจองคิวไม่ทัน?"
Bottom half (bright, clean, light blue): the same phone showing a confirmed booking card, calm feel. Text: "ให้บอทรับคิวแทน คิวไม่ชน ลงชีตให้เอง"
Footer: green pill button "ทักไลน์ได้เลย". Logo small at bottom-left.
Show hands only, no faces.
```

## C. ปกคลิป TikTok 9:16 (1080×1920)
```
Vertical 1080x1920 TikTok cover.
Keep all text inside the middle area (top 15% and bottom 25% stay empty for TikTok buttons and captions).
Big headline in 2 lines: "ร้านเล็บ" / "รับคิวใน LINE เอง"
Under it a small yellow-ish highlight tag: "ร้านตัวอย่าง"
Visual: a large phone screen with a booking confirmation card, small calendar icon with a check mark.
No button, no logo.
```

## D. ภาพเรื่องเล่าผู้ก่อตั้ง 1:1 (ใช้กับรูปจริงของคุณ)
```
Square 1080x1080. Use the attached photo of me unchanged (do not alter my face). Place it on the right in a rounded frame.
Left side text: "ผมทำระบบจองคิวบน LINE ให้ร้านเล็ก" and smaller "ทำเอง ดูแลเอง ทักผมได้โดยตรง"
Light sky-blue background with soft waves. Logo small at top-left.
```

## E. แสดง Demo ร้านตัวอย่าง (Nailly Studio)
```
Square 1080x1080. A phone showing a chat with shop name "Nailly Studio (ร้านตัวอย่าง)" at the top.
Bubbles: customer "ทาสีเจลมือราคาเท่าไหร่คะ" → shop "590 บาท ใช้เวลาประมาณ 1 ชม. ค่ะ"
Headline above: "ลองถามบอทร้านตัวอย่าง"
The words "ร้านตัวอย่าง" must be clearly visible.
```

## เปลี่ยนขนาดอย่างเดียว (ใช้กับภาพที่ได้แล้ว)
```
Recreate this exact design at [1080x1920]. Keep all Thai text identical, keep colors and style. Move all text and the button into the center safe area.
```

## เช็กลิสต์ก่อนโพสต์
- [ ] สะกดไทยถูกทุกตัว (สระ วรรณยุกต์ ไม่เกินไม่ขาด) — ถ้าผิด แก้ใน Canva หรือสั่ง AI แก้เฉพาะคำนั้น
- [ ] โลโก้เป็นของจริง (ไอคอนจุดเชื่อมสีฟ้าเขียว) ไม่ใช่รูปสมอง/หุ่นยนต์
- [ ] ไม่มีโลโก้ LINE · ไม่มี "AI 24/7" · "2 วินาที" · "ฟรี" · คลินิก · หมอ
- [ ] ไม่มีรีวิว ดาว หรือตัวเลขที่ไม่ได้วัด
- [ ] ถ้ามีชื่อร้าน ต้องมีคำว่า "ร้านตัวอย่าง"
- [ ] ปุ่มชวนทำมีอย่างเดียว คือ "ทักไลน์ได้เลย"
- [ ] ภาพแนวตั้ง: ข้อความไม่ชิดขอบบน/ล่าง
