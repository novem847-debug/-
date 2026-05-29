# 🤖 Cyborg Lucky Draw - Face Detection System

ระบบสุ่มผู้โชคดีจากการตรวจจับใบหน้า (Face Detection) ด้วยธีม Sci-Fi Cyberpunk HUD

## 🎯 ฟีเจอร์หลัก

✅ **Sci-Fi Cyberpunk UI** - ธีมสไตล์ไซไฟ cyberpunk เรืองแสง  
✅ **Real-time Face Detection** - ตรวจจับใบหน้าแบบ Real-time โดยใช้ face-api.js  
✅ **Random Selection** - สุ่มเลือกใบหน้า 1 ท่านจากทั้งหมด  
✅ **Animated Effects** - เอฟเฟค glitch, neon glow, และ zoom animation  
✅ **Sound Effects** - เสียงเอฟเฟคสไตล์ไซไฟ (รองรับไฟล์ sfx.mp3)  
✅ **Responsive Design** - ทำงานได้ดีบนอุปกรณ์ต่างๆ

## 📋 ข้อกำหนดระบบ

- **Browser**: Chrome, Firefox, Safari, Edge (รุ่นล่าสุด)
- **Hardware**: Webcam/กล้องเว็บ
- **Permissions**: ต้องอนุมัติการเข้าถึงกล้อง

## 🚀 วิธีการรัน

### 1. ดาวน์โหลดหรือโคลนโปรเจกต์
```bash
git clone https://github.com/novem847-debug/-.git
cd -
```

### 2. เปิด index.html ด้วย Live Server

**วิธี A: ใช้ VS Code Live Server**
- ติดตั้ง Live Server extension
- คลิกขวา index.html → Open with Live Server

**วิธี B: ใช้ Python**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```
แล้วเข้า http://localhost:8000

**วิธี C: ใช้ Node.js http-server**
```bash
npm install -g http-server
http-server
```

### 3. ให้สิทธิ์การเข้าถึงกล้อง
- ในหน้า browser จะมีป้อปอัป ขอสิทธิ์เข้าถึงกล้อง
- คลิก "Allow" เพื่ออนุมัติ

### 4. ใช้งาน
1. กดปุ่ม "เริ่มสแกนเป้าหมาย" เพื่อเริ่มตรวจจับใบหน้า
2. ระบบจะแสดงจำนวนใบหน้าที่ตรวจจับได้ (TARGET COUNT)
3. หลังจาก 5 วินาที ระบบจะสุ่มเลือกใบหน้า 1 ท่าน
4. แสดงข้อความ "คุณคือผู้ถูกเลือก" พร้อมเอฟเฟค
5. กดปุ่ม "หยุดสแกน" เพื่อหยุดการทำงาน

## 📁 โครงสร้างไฟล์

```
├── index.html          # ไฟล์หลัก HTML
├── style.css           # สไตล์ CSS (Sci-Fi theme)
├── script.js           # โค้ด JavaScript
├── sfx.mp3            # ไฟล์เสียง (ตัวเลือก)
└── README.md          # ไฟล์นี้
```

## 🔊 เพิ่มเสียง Sound Effect

### 1. เตรียมไฟล์เสียง
- หาไฟล์เสียง `.mp3` สไตล์ไซไฟ (ค้นหา "sci-fi beep sound effect" ใน YouTube หรือ Freesound)
- ตั้งชื่อว่า `sfx.mp3` เก็บไว้ในโฟลเดอร์เดียวกับ index.html

### 2. ตัวอย่างไซต์ที่ดาวน์โหลดเสียง
- [Freesound.org](https://freesound.org) - ค้นหา "beep sci-fi"
- [Zapsplat.com](https://www.zapsplat.com) - ค้นหา "beep" หรือ "scan"
- [YouTube Audio Library](https://www.youtube.com/audiolibrary) - ค้นหา "beep sound"

### 3. โค้ด HTML ที่รองรับ
```html
<audio id="sfxAudio" preload="auto">
    <source src="sfx.mp3" type="audio/mpeg">
</audio>
```

## 🔧 การปรับแต่ง

### เปลี่ยนสี Neon
แก้ไขใน `style.css`:
```css
/* เปลี่ยน #0ff (cyan) เป็นสีอื่น */
.hud-center {
    color: #0ff;  /* ลองใช้ #0f0 (green) หรือ #f0f (magenta) */
    text-shadow: 0 0 20px #0ff;
}
```

### เปลี่ยนเวลาการเลือก
แก้ไขใน `script.js`:
```javascript
// บรรทัดที่ตรวจสอบ - เปลี่ยน 5000 เป็นค่าอื่น (มิลลิวินาที)
setTimeout(() => {
    system.selectWinner();
}, 5000);  // เปลี่ยนตรงนี้
```

### เปลี่ยนข้อความผู้ชนะ
แก้ไขใน `index.html`:
```html
<div class="winner-text" id="winnerText">คุณคือผู้ถูกเลือก</div>
<!-- เปลี่ยนข้อความได้ที่นี่ -->
```

## 🐛 Troubleshooting

### ❌ "Not Allowed to access the camera"
- ตรวจสอบสิทธิ์กล้อง ให้ Allow ในเบราว์เซอร์
- ลองใช้ HTTPS แทน HTTP
- ลองเบราว์เซอร์อื่น

### ❌ "Models failed to load"
- ตรวจสอบ Internet connection
- CDN อาจช้า ลองรีโหลด
- ลองปิดแล้วเปิดใหม่

### ❌ "No faces detected"
- ปรับมุมกล้อง ให้เห็นใบหน้าชัดเจน
- ปรับแสงให้เพียงพอ
- ขยับไปไหนหน้ากล้อง

### ❌ "Audio not playing"
- ตรวจสอบว่าไฟล์ sfx.mp3 อยู่ในโฟลเดอร์เดียวกับ index.html
- บางเบราว์เซอร์ต้องการ user interaction ก่อนเล่นเสียง (ปกติ)
- ลองใช้ไฟล์เสียงรูปแบบอื่น (.wav, .ogg)

## 📚 ไลบรารีที่ใช้

- **TensorFlow.js** - Machine learning library
- **face-api.js** - Face detection library
- **Vanilla JavaScript** - No framework needed
- **CSS 3** - Modern styling with animations

## 🎨 API Reference

### Class: CyborgLuckyDraw

#### Methods
- `init()` - เริ่มต้นระบบ
- `loadModels()` - โหลดโมเดล AI
- `initCamera()` - เริ่มต้นกล้อง
- `startScan()` - เริ่มการสแกน
- `stopScan()` - หยุดการสแกน
- `detectFaces()` - ตรวจจับใบหน้า
- `selectWinner()` - สุ่มเลือกผู้ชนะ
- `playSoundEffect()` - เล่นเสียง

## 💡 เคล็ดลับและ Best Practices

1. **ปรับแสง**: ตรวจสอบให้แสงดี ไม่มีเงา
2. **ระยะห่าง**: วางตัวห่างจากกล้องประมาณ 1-2 เมตร
3. **พื้นหลัง**: พื้นหลังที่เรียบๆ ช่วยการตรวจจับ
4. **หลายคน**: ระบบรองรับหลายใบหน้าพร้อมกัน
5. **Performance**: ถ้าช้า ลองปิดอื่นๆ แล้วเปิดใหม่

## 📄 License

Open source - ใช้ได้อย่างอิสระ

## 👨‍💻 Author

Created for Face Detection Lucky Draw System

## 🤝 Support

มีปัญหาหรือคำถาม? ลองดูคลิป guide หรือติดต่อ support

---

**Happy Scanning! 🎯✨**