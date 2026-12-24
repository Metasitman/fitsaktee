# FitSakTee — Fitness & Nutrition Guide

เว็บไซต์ static ภาษาไทย (HTML, CSS, Vanilla JavaScript, Bootstrap 5.3) ไม่มี backend

## ดูในเครื่อง
แตกไฟล์ zip แล้วดับเบิลคลิก `index.html` (ต้องต่ออินเทอร์เน็ตเพื่อโหลด Bootstrap และฟอนต์จาก CDN)

## ขึ้น GitHub Pages
1. สร้าง repository ใหม่ (Public) เช่น `fitwise`
2. อัปโหลด **ไฟล์ข้างในโฟลเดอร์** `fitwise/` ให้ `index.html` อยู่ชั้นบนสุดของ repo (Add file → Upload files)
3. Settings → Pages → Source: *Deploy from a branch* → Branch `main`, โฟลเดอร์ `/ (root)` → Save
4. รอสักครู่ เว็บจะอยู่ที่ `https://<ชื่อผู้ใช้>.github.io/fitwise/`

## โครงสร้าง
- `*.html` หน้าเว็บ 8 หน้า
- `css/` สไตล์ · `js/` โค้ด (`calculator-core.js` คือสูตรคำนวณ)
- `data/` ข้อมูลท่าฝึก ตารางฝึก และอาหาร (แก้เนื้อหาได้ที่นี่)
- `assets/` ภาพประกอบ SVG ที่จัดทำเอง
- `tests/` ทดสอบสูตร: `node --test tests/calculator.test.js`

ข้อมูลเพื่อการศึกษาเท่านั้น ไม่ใช่คำแนะนำทางการแพทย์
