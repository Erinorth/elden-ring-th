/* Walkthrough Capital Outskirts + Leyndell + Subterranean Shunning-Grounds (อ้างอิง Fextralife wiki, ธ.ค. 2026)
   ไม่รวมวัตถุดิบคราฟต์และ Golden Rune */
window.ER_DATA = Object.assign(window.ER_DATA || {}, {
  walkLeyndell: [
    {
      id: "e01", title: "Capital Outskirts", lv: "80–100", part: "base",
      steps: [
        { t: "i", s: "Map (Leyndell)", d: "แท่นหินใกล้ Site of Grace Outer Wall Phantom Tree" },
        { t: "q", s: "Minor Erdtree Church: Melina → ท่าทาง Outer Order", d: "นอกประตูตะวันตกของ Leyndell — Missionary's Cookbook [4] ในทางเข้า, Golden Order Seal ที่ศพใต้ต้นไม้" },
        { t: "r", s: "Hermit Merchant's Shack", d: "บนหน้าผาในกำแพงนอกตะวันตกเฉียงเหนือ — ขาย Sentry's Torch, Note: Below the Capital, Perfume Bottle, ชุด Prophet" },
        { t: "b", s: "Bell Bearing Hunter → Medicine Peddler's Bell Bearing", d: "Hermit Merchant's Shack ตอนกลางคืน" },
        { t: "b", s: "Deathbird → Twinbird Kite Shield", d: "ทางตะวันออกเฉียงเหนือของ Hermit Merchant's Shack — กลางคืนเท่านั้น" },
        { t: "i", s: "Golden Seed ×5", d: "2 ใต้ต้นไม้เรืองแสงในประตูตะวันตก / 2 ใต้ต้นไม้เรืองแสงฝั่งตะวันตกเฉียงเหนือ / 1 จาก Lesser Ulcerated Tree Spirit ในค่ายทหารทางใต้ของ Outer Wall Phantom Tree" },
        { t: "r", s: "Sealed Tunnel", d: "ใต้ทะเลสาบข้างประตูตะวันตกที่ปิดอยู่ — ตีโพรงน่าสงสัยเพื่อเปิดกำแพงลับ" },
        { t: "i", s: "Sealed Tunnel: Smithing-Stone Miner's Bell Bearing [2], Stonesword Key", d: "หีบหลังทางลับที่สอง / ทางใต้ในพื้นที่ใหญ่ที่สอง" },
        { t: "i", s: "Sealed Tunnel: Smithing Stone [6] ×4, Somber [5], Rune Arc", d: "รูปปั้นในหลุม (ล่อ Abductor Virgin ให้ทุบ) และผนังในหลุม / ผนังตอนกระโดดลงสุดท้าย" },
        { t: "b", s: "Onyx Lord → Onyx Lord's Greatsword", d: "ลานล่างสุดของ Sealed Tunnel" },
        { t: "i", s: "Divine Tower of West Altus: เปิดพลัง Rykard's Great Rune", d: "ผ่านกำแพงลวงตาใน Sealed Tunnel — ประตูปิดจนกว่าจะล้ม Rykard" },
        { t: "r", s: "Auriza Hero's Grave (Stonesword Key 1)", d: "ตามทางหลักไปตะวันออกในกำแพง Capital Outskirts — รูปปั้น Imp ซ้ายของแท่นบูชาหลัง Site of Grace" },
        { t: "i", s: "Auriza Hero's Grave: Golden Epitaph, Vulgar Militia Ashes, Stonesword Key, Crucible Feather Talisman", d: "ห้องหลังประตู Imp / ห้องเลยรูปปั้นที่มี Basilisk / ศพบนทางลาดรถม้า / มี Omen เฝ้าหลังเหตุการณ์รถม้า" },
        { t: "i", s: "Auriza Hero's Grave: Ash of War: Holy Ground + ชุด Tree Sentinel", d: "ได้เมื่อรถม้าชนกัน — ยกเสาพ่นไฟให้สัญลักษณ์ทำให้รถม้าชน" },
        { t: "b", s: "Crucible Knight + Crucible Knight Ordovis → Ordovis's Greatsword + ชุด Crucible Axe", d: "บอสของ Auriza Hero's Grave" },
        { t: "r", s: "Auriza Side Tomb", d: "ลง Spiritspring ใต้ Capital Rampart ไปตะวันออกเฉียงเหนือ — หีบเป็นกับดักวาร์ป มีห้องหน้าตาเหมือนกันสองชุด" },
        { t: "i", s: "Auriza Side Tomb: Perfumer's Cookbook [3], Ritual Pot ×2", d: "ห้องที่มีโถใหญ่ 2 ใบ (วาร์ปจากหีบในโบสถ์) / โถบนยอดบันไดห้องกลับด้าน / ใกล้ธรณีบันไดห้องซุ้มลูกบาศก์" },
        { t: "b", s: "Grave Warden Duelist → Soldjars of Fortune Ashes", d: "บอสของ Auriza Side Tomb (Living Jar ในลานโจมตีด้วย)" },
        { t: "i", s: "Smithing Stone [6]", d: "ล่อ Lesser Runebear ให้ทุบรูปปั้นนอก Auriza Hero's Grave" },
        { t: "b", s: "Draconic Tree Sentinel → Dragon Greatclaw + Dragonclaw Shield", d: "ปลายทางก่อนประตูเข้า Leyndell (จาก Hermit Merchant's Shack ไปตะวันออกเฉียงใต้ แล้วใต้ แล้วตะวันออก)" }
      ]
    },
    {
      id: "e02", title: "Leyndell, Royal Capital", lv: "90–110", part: "base",
      steps: [
        { t: "w", s: "ต้องมี Great Rune 2 ชิ้นและเคยไป Roundtable Hold จึงเข้าเมืองได้", d: "ประตูตะวันออกเฉียงเหนือ — Site of Grace East Capital Rampart" },
        { t: "w", s: "หลังล้ม Maliketh เมืองจะกลายเป็น Ashen Capital — ของหลายอย่างและเควสหายถาวร", d: "เก็บให้ครบก่อนไปเผา Erdtree (เช่น Bolt of Gransax, Coded Sword, Flightless Bird Painting, Barrier of Gold)" },
        { t: "i", s: "หลังคาฝั่งตะวันออก: Stonesword Key, Somber [5], Smithing Stone [4]", d: "ทางบนหลังคาเลยรูปปั้นแตก / ศพหลังรูปปั้นแตกบนสะพานใต้ / ศพหลังรูปปั้นถ้วยบนถนน Avenue" },
        { t: "i", s: "Hero's Rune [5]", d: "ห้องที่มี Lesser Crucible Knight Ordovis ใกล้น้ำพุ" },
        { t: "b", s: "Erdtree Avatar → Lord's Rune", d: "ลาดตระเวนถนนใหญ่นอกประตูตะวันออกเฉียงใต้ของ Avenue Balcony (ย่องผ่านได้)" },
        { t: "i", s: "Golden Seed", d: "Lesser Ulcerated Tree Spirit ทางเหนือของ Avenue Balcony" },
        { t: "i", s: "Lower Capital: Black Bow, Guilty Hood, Lost Ashes of War", d: "ศพบนหลังคาใกล้สุสาน / ศพปลายท่อระบายน้ำ / ทางตันในท่อ (Fingercreeper เกาะผนัง)" },
        { t: "i", s: "Lower Capital Church: ชุด Lionel + Deathbed Dress", d: "บนเตียงในโบสถ์ — Omensmirk Mask จาก Lesser Omenkiller ใกล้โบสถ์" },
        { t: "i", s: "ห้องแปดเหลี่ยม: Perfume Bottle + Seedbed Curse", d: "หีบบนยอดบันไดลิง / บันไดวนด้านบน" },
        { t: "i", s: "Flamedrake Talisman +1", d: "ซุ้มซ้ายห้องอภิปรายชั้นบน (หลังดึงคันโยก) — Ash of War: Thunderbolt อยู่ใน Subterranean Shunning-Grounds" },
        { t: "i", s: "West Capital Rampart: Cane Sword + Golden Seed", d: "ศพบนบันไดลวดลายทางใต้ / ต้นไม้เรืองแสงข้าง Valiant Gargoyle" },
        { t: "b", s: "Valiant Gargoyle → Gargoyle's Halberd", d: "West Capital Rampart (ไม่เกิดใหม่)" },
        { t: "i", s: "Roundtable Hold เก่า: Sanctified Whetblade, Coded Sword, Two Fingers' Prayerbook, ท่าทาง By My Sword", d: "คลังอาวุธหลังประตูโค้ง / ห้องที่ Two Fingers เคยอยู่ / ห้องอาหาร / ห้องนอนในคลังอาวุธ" },
        { t: "i", s: "Alberich's Set + Stormhawk Axe", d: "ศพกลางห้องโถงใหญ่ / ลานห้องโถงใหญ่" },
        { t: "i", s: "Fortified Manor: Flightless Bird Painting", d: "ห้องนอนชั้นแรก — ปลดล็อก Fire's Deadly Sin ที่ Windmill Village" },
        { t: "i", s: "Blessed Dew Talisman + Gravel Stone Seal", d: "หีบในบริเวณลิฟต์ลาน (ลิฟต์ Divine Bridge) / Leyndell Knight ตัวล่างนอกห้องโถง" },
        { t: "i", s: "Stonesword Key ×2 + Smithing Stone [6]", d: "ป้อมยาม (ขึ้นทางกรงเล็บมังกร) / หลังคาคอกม้า Fortified Manor" },
        { t: "b", s: "Godfrey, First Elden Lord (ร่างเงาทอง) → Talisman Pouch", d: "จาก West Capital Rampart ตามกำแพงลงใต้ ปีนกิ่งไม้ขึ้นระเบียง ผ่านหมอกทางเหนือ — Somber [5] ×3 มุมตะวันตกเฉียงเหนือของลาน" },
        { t: "i", s: "Erdtree Bow, Celestial Dew, Golden Order Principia (Law of Regression)", d: "ห้องที่เข้าทางหน้าต่างข้างสะพาน Erdtree Sanctuary" },
        { t: "i", s: "Ritual Shield Talisman + Star Fist", d: "ยอดอาคารข้างโคลอสเซียม" },
        { t: "i", s: "Bolt of Gransax", d: "ปีนขึ้นหอกทองยักษ์ — Stonesword Key บนหลังคาศาลาใต้หอก" },
        { t: "i", s: "Barrier of Gold", d: "Teardrop Scarab ล่องหนใน Upper Leyndell" },
        { t: "i", s: "Official's Attire + Blade of Calling", d: "กระโดดออกกลางทางขณะขึ้นลิฟต์ — เก้าอี้ในทางเดิน / ห้องปลายทาง" },
        { t: "b", s: "Morgott, the Omen King → Morgott's Great Rune + Remembrance of the Omen King", d: "จาก Queen's Bedchamber ขึ้นบันไดใต้ไปหมอก — แพ้ดาเมจฟัน (Slash)" },
        { t: "i", s: "Rold Medallion", d: "Melina มอบให้ที่ Site of Grace Queen's Chamber หลังล้ม Morgott" },
        { t: "i", s: "Divine Tower of East Altus: เปิดพลัง Morgott's / Mohg's Great Rune", d: "จาก Avenue Balcony ขึ้นบันไดเลี้ยวซ้ายออกประตูใหญ่ ขึ้นลิฟต์ศาล — ระวัง Fell Twins ซุ่ม" }
      ]
    },
    {
      id: "e03", title: "Subterranean Shunning-Grounds และ Leyndell Catacombs", lv: "90–110", part: "base",
      steps: [
        { t: "r", s: "ลงบ่อน้ำสู่ Subterranean Shunning-Grounds", d: "จาก Avenue Balcony ขึ้นบันไดขวา ออกประตูตะแกรง ไปหลังคาชุดที่สอง ลงลาน — บ่อน้ำอยู่ทางเหนือกลางลาน" },
        { t: "i", s: "Ash of War: Thunderbolt", d: "Teardrop Scarab ทองบนระเบียงที่กระโดดข้ามตอนเข้า" },
        { t: "i", s: "Bloodsoaked Mask + Manchettes, Shadow Bait", d: "ศพหลัง Omen ในซอกตะวันออกเฉียงเหนือของ Underground Roadside / ศพในห้องหลัง Omen (คันโยกเปิดทางลัด)" },
        { t: "i", s: "Mohg's Shackle", d: "ผนังตะวันออกเฉียงใต้ของห้องท่อ หลังกุ้งยักษ์ที่ฝังตัว — ใช้กับ Mohg ทั้งสองร่าง" },
        { t: "i", s: "Nomad Ashes, Stonesword Key, Omen Bairn, Ritual Pot", d: "แท่นสั้นเลยบันได Basilisk / ปลายห้อง Wraith Caller (หลุมแรกหลังทางลัดท่อ) / Omen ตัวเดียวปลายท่อ / ห้อง Living Jar ในเขาวงกตท่อ" },
        { t: "i", s: "Somber [6], [7] ×2, [8]", d: "Teardrop Scarab เงินบนขอบ / โซนกุ้งยักษ์ / Scarab ในท่อ / ห้อง Omen ปลายบันไดลิง" },
        { t: "q", s: "ปล่อยร่างของ Dung Eater", d: "ต้องได้ Sewer-Gaol Key จากเขาที่ Roundtable Hold (แสดง Seedbed Curse) — คุกหลังมือยักษ์ ขึ้นบันไดลิงทางตะวันตกเฉียงเหนือ" },
        { t: "r", s: "Leyndell Catacombs", d: "จาก Underground Roadside ลงท่อตะวันออกเฉียงใต้ ผ่านกุ้งยักษ์ไปรอยแยกในผนัง" },
        { t: "i", s: "Leyndell Catacombs: Crucible Scale Talisman + Haligdrake Talisman +1", d: "ห้องทางตันมี Omen ข้ามรูปปั้นพ่นไฟบนระเบียงชั้นแรก / ขึ้นลิฟต์จาก Site of Grace ใกล้ Spirit-Caller Snail" },
        { t: "b", s: "Esgar, Priest of Blood → Lord of Blood's Exultation", d: "ห้องที่ปิดตายชั้นแรก — ดึงคันโยกบนจุดมองบ่อโลงศพ" },
        { t: "b", s: "Mohg, the Omen → Erdtree's Favor +1 (หีบ)", d: "หลัง Cathedral of the Forsaken ก้นห้องทรงกระบอก — ใช้ Mohg's Shackle ได้ 2 ครั้ง; ตีกำแพงหลังหีบเปิดทางลับไป Deeproot Depths" },
        { t: "w", s: "Frenzied Flame Proscription (หลังล้ม Morgott)", d: "ถ้าถอดชุดเกราะผ่านประตูไปพบ Three Fingers จะล็อกฉากจบ Lord of Frenzied Flame (แก้ได้ด้วย Miquella's Needle)" },
        { t: "i", s: "Frenzied Flame Proscription: Frenzied's Cookbook [2], Inescapable Frenzy, Fingerprint Stone Shield, Rune Arc", d: "ซอกปลายคานล่างสุด / ศพบนแท่นหลุมศพชั้นล่าง / ปลายทางเดินชั้นล่างสุด / หีบหลังกำแพงลวงตาซุ้มกลาง" },
        { t: "i", s: "Note: Miquella's Needle + Nomadic Merchant's Set + Eye of Yelough", d: "ในเต็นท์ 3 หลัง (ให้ Nomad ทำลายเต็นท์ หรือยืนข้างเต็นท์แล้วออกเกมโหลดใหม่)" }
      ]
    }
  ]
});
