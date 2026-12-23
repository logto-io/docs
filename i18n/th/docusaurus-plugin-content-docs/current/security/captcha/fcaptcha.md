---
slug: /security/captcha/fcaptcha
sidebar_label: FCaptcha
---

# FCaptcha

[FCaptcha](https://github.com/WebDecoy/FCaptcha) เป็นผู้ให้บริการ CAPTCHA แบบโอเพนซอร์สที่โฮสต์เองได้ หน้าลงชื่อเข้าใช้ในตัวของ Logto จะขอโทเค็นใหม่ในเบื้องหลังสำหรับการส่งข้อมูลที่มีการป้องกันแต่ละครั้ง ผู้ใช้ไม่จำเป็นต้องเลือกช่องทำเครื่องหมายหรือแก้ปริศนา

## ตั้งค่าอินสแตนซ์ที่โฮสต์เอง {#set-up-a-self-hosted-instance}

ทำตาม [คู่มือเริ่มต้นใช้งาน FCaptcha](https://docs.webdecoy.com/fcaptcha/quickstart/) เพื่อเรียกใช้อินสแตนซ์เฉพาะสำหรับ Logto ก่อนเริ่มเซิร์ฟเวอร์ ให้เรียกใช้ `openssl rand -hex 32` สองครั้งเพื่อสร้าง Secret สองชุดที่แยกจากกัน ตั้งค่าตัวแปรสภาพแวดล้อมต่อไปนี้บนเซิร์ฟเวอร์ หากใช้ Docker ให้ส่งตัวแปรแต่ละตัวไปยังคอนเทนเนอร์ด้วย `-e`

- `FCAPTCHA_ALLOWED_HOSTNAMES`: ชื่อโฮสต์ของหน้าลงชื่อเข้าใช้ Logto เช่น `auth.example.com` โดยไม่รวมโปรโตคอลหรือพาธ หากผู้ใช้ลงชื่อเข้าใช้ผ่านหลายโดเมน ให้คั่นชื่อโฮสต์ด้วยเครื่องหมายจุลภาค
- `FCAPTCHA_SITE_KEYS`: คีย์ไซต์สาธารณะที่คุณเลือกใช้กับ Logto เช่น `logto`
- `FCAPTCHA_SECRET`: ใช้ Secret ชุดแรกเพื่อลงนามโทเค็น เก็บ Secret นี้ไว้บนเซิร์ฟเวอร์ FCaptcha เท่านั้น
- `FCAPTCHA_VERIFY_SECRET`: ใช้ Secret ชุดที่สองเพื่อให้ Logto ตรวจสอบโทเค็น

เปิดให้อินสแตนซ์เข้าถึงได้ผ่าน URL HTTPS สาธารณะ เช่น `https://captcha.example.com` ซึ่งทั้งเบราว์เซอร์ของผู้ใช้และเซิร์ฟเวอร์ Logto สามารถเข้าถึงได้ ตรวจสอบว่า `https://captcha.example.com/ready` ส่งกลับ `{"status":"ok"}`

## กำหนดค่า Logto {#configure-logto}

ไปที่ **Console > Security > CAPTCHA** แล้วคลิก **Add CAPTCHA** เลือก **FCaptcha** คลิก **Next** แล้วกรอกข้อมูลในช่องต่อไปนี้:

- **FCaptcha endpoint**: URL พื้นฐานสาธารณะ เช่น `https://captcha.example.com` หากใช้คำนำหน้าพาธ ให้ระบุด้วย (ตัวอย่างเช่น `https://example.com/fcaptcha`) Logto จะเพิ่ม `/siteverify` ให้โดยอัตโนมัติ ไม่ต้องระบุข้อมูลรับรอง พารามิเตอร์คิวรี ส่วนต่อท้าย URL หรือไวลด์การ์ด
- **Site key**: คีย์ไซต์ที่ตั้งค่าไว้ใน `FCAPTCHA_SITE_KEYS` เช่น `logto`
- **Secret key**: ค่าของ `FCAPTCHA_VERIFY_SECRET` ห้ามกรอกคีย์สำหรับลงนาม (`FCAPTCHA_SECRET`) ในช่องนี้

คลิก **Save and Done**

หรือจะกำหนดค่าผู้ให้บริการผ่าน Management API ด้วย `PUT /api/captcha-provider` ก็ได้:

```json
{
  "config": {
    "type": "FCaptcha",
    "endpoint": "https://captcha.example.com",
    "siteKey": "logto",
    "secretKey": "<FCAPTCHA_VERIFY_SECRET>"
  }
}
```

## เปิดใช้และทดสอบ CAPTCHA {#enable-and-test-captcha}

1. กลับไปที่ **Console > Security > CAPTCHA** เปิด **Enable CAPTCHA** แล้วบันทึกการเปลี่ยนแปลง
2. เปิดหน้าลงชื่อเข้าใช้ของแอปพลิเคชันในหน้าต่างเบราว์เซอร์ส่วนตัว แล้วลงชื่อเข้าใช้ด้วยรหัสผ่าน FCaptcha จะทำงานโดยไม่แสดงโจทย์ท้าทาย
3. ใน **Console > [บันทึกการตรวจสอบ](/developers/audit-logs)** ค้นหาเหตุการณ์ **Create CAPTCHA verification** (`Interaction.Create.Captcha`) ของการลงชื่อเข้าใช้ครั้งนั้น แล้วตรวจสอบว่าสำเร็จ

หากการตรวจสอบล้มเหลว ให้ตรวจสอบว่า `FCAPTCHA_ALLOWED_HOSTNAMES` มีชื่อโฮสต์ของหน้าลงชื่อเข้าใช้ และ Secret สำหรับการตรวจสอบตรงกับ **Secret key** หรือไม่ เบราว์เซอร์จะเรียก `/api/score` ขณะที่มีเพียงเซิร์ฟเวอร์ Logto เท่านั้นที่เรียก `/siteverify` หากตัวตรวจสอบไม่พร้อมใช้งาน Logto จะบล็อกการส่งข้อมูลโดยไม่ลองอีกครั้ง

## ใช้ UI ของคุณเอง {#bring-your-ui}

หากใช้ [UI ของคุณเอง](/customization/bring-your-ui/) หน้าลงชื่อเข้าใช้ที่กำหนดเองของคุณจะต้องขอโทเค็นด้วยตัวเอง นำเข้า `FCaptcha` ในฐานะ default export จาก `@webdecoy/fcaptcha-client` แล้วเรียก `FCaptcha.invisible({ siteKey, serverUrl, autoScore: false })` โดยใช้ **Site key** และ **FCaptcha endpoint** ของคุณ

เรียก `execute('interaction')` บนอินสแตนซ์ที่ส่งกลับมาสำหรับการส่งข้อมูลแต่ละครั้ง หากสำเร็จ ให้ส่ง `token` ที่ส่งกลับมาเป็น `captchaToken` ใน `PUT /api/experience` Logto จะตรวจสอบว่า action ของโทเค็นเป็น `interaction` และชื่อโฮสต์ตรงกับชื่อโฮสต์ของหน้าลงชื่อเข้าใช้ เก็บ Secret ทั้งสองชุดให้พ้นจากส่วนหน้าเว็บของคุณ
