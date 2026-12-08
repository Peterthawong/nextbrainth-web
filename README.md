# Next Brain — เว็บไซต์

เว็บไซต์ของ [Next Brain](https://nextbrainth.com) ผู้ช่วย AI บน LINE สำหรับธุรกิจที่ต้องนัดหมาย
ตอบแชทจากข้อมูลจริงของร้าน รับจองคิวโดยไม่ชนกัน และส่งต่อแอดมินเมื่อบอทตอบไม่ได้

## ไฟล์ในโปรเจกต์

| ไฟล์ | หน้าที่ |
| --- | --- |
| `index.html` | หน้าแรก (ไฟล์เดียว: Tailwind CSS, สลับภาษา TH/EN, โหมดมืด, Demo แชตจำลอง, ทัวร์แนะนำระบบ) |
| `privacy.html` | นโยบายความเป็นส่วนตัว |
| `logo.svg` | โลโก้และ favicon |
| `og-image.png` | ภาพตัวอย่างเวลาแชร์ลิงก์ (1200×630) |

## แก้ข้อความบนเว็บ

ข้อความแต่ละจุดอยู่ 2 ที่ ต้องแก้ให้ตรงกัน:
1. ใน HTML ที่ element ที่มี `data-i18n="..."`
2. ในตัวแปร `translations` ท้ายไฟล์ ทั้งส่วน `th` และ `en` (ถ้าแก้แค่ HTML พอกดสลับภาษา ข้อความเก่าจะกลับมา)

## ติดต่อ

LINE: [@nextbrainth](https://line.me/R/ti/p/@nextbrainth) · อีเมล: contact@nextbrainth.com · TikTok: [@nextbrainth](https://www.tiktok.com/@nextbrainth)

## บันทึกงานธุรกิจ

การตัดสินใจ งานค้าง และวิธีเริ่มแชตใหม่ อยู่ใน [`BUSINESS_LOG.md`](BUSINESS_LOG.md)
