/* Walkthrough Shadow of the Erdtree (อ้างอิง Fextralife wiki, ธ.ค. 2026)
   ไม่รวมวัตถุดิบคราฟต์และรูน */
window.ER_DATA.walkthrough = (window.ER_DATA.walkthrough || []).concat([
  {
    id: "x01", title: "DLC 1: เข้าสู่ดินแดนแห่งเงา และ Gravesite Plain", lv: "Blessing 0–4", part: "dlc",
    steps: [
      { t: "w", s: "ต้องล้ม Starscourge Radahn และ Mohg, Lord of Blood ก่อน", d: "แตะแขนที่เหี่ยวบนรังไหมของ Miquella ในห้องบอส Mohg" },
      { t: "w", s: "ระบบเลเวล DLC: Scadutree Fragment เพิ่ม Scadutree Blessing, Revered Spirit Ash เพิ่มพลัง Spirit Ash และ Torrent", d: "อัปที่ Site of Grace — มีผลเฉพาะในดินแดนแห่งเงา" },
      { t: "i", s: "Map: Gravesite Plain", d: "ถนนหลักไปทางเหนือ" },
      { t: "q", s: "Three-Path Cross: Hornsent → Cross Map / Redmane Freyja", d: "Scadutree Fragment ข้าง Miquella's Cross" },
      { t: "q", s: "Main Gate Cross: Sir Ansbach และ Moore (พ่อค้า)", d: "Ansbach ขอให้ตามหา Miquella's Cross — Scadutree Fragment ข้างไม้กางเขน" },
      { t: "i", s: "Church of Consolation: Scadutree Fragment ×2", d: "ข้างรูปปั้น Marika" },
      { t: "i", s: "Scadutree Fragment อื่น ๆ", d: "รูปปั้นในค่ายทหาร Castle Front / Pillar Path Cross / ศัตรูเงาแบกหม้อที่ Scorched Ruins และ Cliffroad Terminus" },
      { t: "i", s: "Revered Spirit Ash ×2", d: "แท่นตะวันออกเฉียงเหนือของ Site of Grace เลยต้นไม้ศพแขวน / แท่นตะวันออกของ Cliffroad Terminus ใกล้บ่อเต่า" },
      { t: "i", s: "Abandoned Ailing Village: Revered Spirit Ash, Ailment Talisman, Greater Potentate's Cookbook [10], Larval Tear", d: "รูปปั้นริมผาตะวันออก (ฆ่า Man-Fly) / ศพห้อยนั่งร้าน / บ้านมุมตะวันตกเฉียงเหนือ / หลุมศพเรืองแสงตอนกลางคืน — ทางเหนือของ Ellac Greatbridge" },
      { t: "r", s: "Belurat Gaol", d: "จาก Greatbridge, North ไปตะวันตกหลัง Ghostflame Dragon ผ่านทะเลสาบและกรงพัง" },
      { t: "i", s: "Belurat Gaol: Greatjar, Lost Ashes of War, Greater Potentate's Cookbook [11]", d: "แท่นในเขาวงกตโถ (ขี่ลิฟต์โถตะวันตก) / ส่วนหม้อใต้แท่นที่ถล่ม" },
      { t: "b", s: "Demi-Human Swordmaster Onze → Demi-Human Swordsman Yosh", d: "บอสของ Belurat Gaol" },
      { t: "r", s: "Fog Rift Catacombs", d: "จาก Castle Front ไปตะวันตกเฉียงเหนือผ่านค่ายใต้นั่งร้าน ตามหลุมศพไปเตาไฟ 2 อัน ลงลิฟต์" },
      { t: "i", s: "Fog Rift Catacombs: Ash of War: Blinkbolt, Stone-Sheathed Sword, Electrocharge, Ancient Dragon Knight's Cookbook [1]", d: "หีบบนแท่นลับ (ขี่กับดักหนามขึ้น) / แท่นมุมขวาสุดหลังกับดัก 3 ชุด / รูซ้ายในห้องกับดักใหญ่ / อุโมงค์ขวาของทางเดินกับดักแรก" },
      { t: "b", s: "Death Knight → Crimson Amber Medallion +3 + Death Knight's Twin Axes", d: "หลังหมอกเหลืองหลังลิฟต์สุดท้าย" },
      { t: "r", s: "Ruined Forge Lava Intake", d: "ตะวันออกเฉียงใต้ของ Castle Front เลี้ยวซ้ายที่เสาล้มมีเตาไฟ" },
      { t: "i", s: "Lava Intake: Anvil Hammer + Ancient Dragon Smithing Stone + Smithscript Dagger + Cookbook [13]", d: "แท่นห้องเล็กบนยอดท่อใหญ่ / ศพใกล้ Golem ก่อนบันไดลิง / ศพบนยอดบันได" },
      { t: "r", s: "Dragon's Pit", d: "ตะวันตกเฉียงใต้ของ Pillar Path Waypoint ใกล้ค่ายของ Igon — ปากถ้ำมีคบไฟ" },
      { t: "b", s: "Ancient Dragon-Man → Dragon-Hunter's Great Katana", d: "เปิดทางไป Dragon's Pit Terminus และ Jagged Peak" },
      { t: "b", s: "Rivermouth Cave: Chief Bloodfiend → Bloodfiend Hexer's Ashes", d: "จาก Temple Town Ruins ลงใต้ไปหลุมศพริมผา แล้วตามผนังไปตะวันตก" },
      { t: "q", s: "Igon (ตะวันตกของ Pillar Path Waypoint) / Thiollier (ใกล้ Pillar Path Cross)", d: "เควสต่อที่ Jagged Peak และ Stone Coffin Fissure" }
    ]
  },
  {
    id: "x02", title: "DLC 2: Belurat, Tower Settlement", lv: "Blessing 2–5", part: "dlc",
    steps: [
      { t: "i", s: "Revered Spirit Ash ×2", d: "รอบรูปปั้นในห้องบันได / ห้องแมงป่องแมงมุม" },
      { t: "i", s: "Somber Smithing Stone [3] + Silver Horn Tender", d: "น้ำพุที่มีวิญญาณสวดมนต์ / ห้องครัว" },
      { t: "b", s: "Fire Knight Queelign (ผู้บุก) → Crusade Insignia", d: "เฉพาะการพบครั้งแรก — Ash of War: Shriek of Sorrow ที่ศพหน้าแท่นบูชา" },
      { t: "q", s: "Storeroom Key → Hornsent Grandam", d: "ศพพิงผนังบนบันไดลิง — Grandam อยู่ในห้องเก็บของ" },
      { t: "i", s: "Well Depths Key + Immunizing Horn Charm +2", d: "ศพในห้องหลังทางเดินศพแขวน / Lesser Ulcerated Tree Spirit พิษ" },
      { t: "i", s: "Bone Bow + Scadutree Fragment + Dried Bouquet", d: "ห้องทางตันหลังแมงป่องแมงมุมใหญ่ 2 ตัว / ห้องเก็บลับหลังซากใกล้ห้อง Bone Bow" },
      { t: "i", s: "Revered Spirit Ash ×2 + Somber Smithing Stone [4] + [5]", d: "Revered Spirit แบกหม้อบนหลังคา / รูปปั้นพังซ้ายต้นไม้ใหญ่ / หลังคา / ขอบใกล้ Shadow Undead" },
      { t: "b", s: "Divine Beast Dancing Lion → Divine Beast Head + Remembrance of the Dancing Lion", d: "Stagefront — เรียก Redmane Freyja ได้ (Revered Spirit Ash บนแท่นหลังลิฟต์)" },
      { t: "q", s: "สวม Divine Beast Head คุยกับ Grandam → Watchful Spirit แล้วพักที่ Small Private Altar รับ Scorpion Stew", d: "ให้ Scorpion Stew กับ Hornsent ได้ Furnace Visage ×3" },
      { t: "w", s: "Euporia อยู่ในเส้นทางลับจาก Enir-Ilim (ช่วงท้าย DLC)", d: "" }
    ]
  },
  {
    id: "x03", title: "DLC 3: Castle Ensis", lv: "Blessing 3–6", part: "dlc",
    steps: [
      { t: "i", s: "Spelldrake Talisman +3", d: "ศพใต้สะพานทางเข้า" },
      { t: "i", s: "Milady + Loyal Knight's Cookbook", d: "หีบบนบันไดลิงบนโครงกำแพงหลังบันไดแรก / หีบห้องซ้ายของทางลาดแรก" },
      { t: "i", s: "Scadutree Fragment", d: "ข้าง Site of Grace Castle Ensis Checkpoint" },
      { t: "i", s: "Wolf Crest Shield + Glintblade Trio", d: "หีบห้องใต้หลังคาที่มี Noble Sorcerer (กระโดดลงฝั่งตะวันตก) / ศพหลังกระโดดลงจากหลังคา" },
      { t: "i", s: "Imbued Sword Key + Rellana's Cameo", d: "หีบในห้องคลังอาวุธของหอ (ห้องซ้ายบนยอดบันได) / แท่นในโบสถ์ที่มีวิญญาณ" },
      { t: "w", s: "ประตูเหนือทางเข้า Castle Ensis ใช้ Imbued Sword Key ได้", d: "วาร์ปไปพื้นที่แยกริมทะเลสาบใหญ่ใน Ancient Ruins of Rauh (ได้ Verdigris Discus เร็วขึ้น) — ไปที่นั่นทีหลังได้โดยไม่ต้องใช้กุญแจ กุญแจหายเมื่อใช้" },
      { t: "b", s: "Moonrithyll, Carian Knight (ผู้บุก) → Moonrithyll's Knight Sword", d: "นอกโบสถ์" },
      { t: "i", s: "Somber Smithing Stone [1]–[6]", d: "ศพตะวันตกของ Checkpoint, หลังอาคารทางเข้า, หลังคาฝั่งตะวันตก, ระเบียงนอก Castle-Lord's Chamber, บันไดหลัง Messmer Soldier" },
      { t: "i", s: "Ash of War: Wing Stance", d: "หีบบนหอข้างสุสาน ไปจากระเบียง Castle-Lord's Chamber" },
      { t: "b", s: "Rellana, Twin Moon Knight → Remembrance of the Twin Moon Knight", d: "เรียก Needle Knight Leda ได้ — เปิดทางไป Scadu Altus" },
      { t: "i", s: "Carian Sorcery Sword", d: "หีบบนกำแพงหลังปราสาท ตามลำธารจาก Ensis Moongazing Grounds (หลังล้ม Rellana)" }
    ]
  },
  {
    id: "x04", title: "DLC 4: Scadu Altus", lv: "Blessing 5–9", part: "dlc",
    steps: [
      { t: "q", s: "Highroad Cross: Needle Knight Leda และ Hornsent (New Cross Map)", d: "Scadutree Fragment ข้างไม้กางเขน" },
      { t: "b", s: "Ralva the Great Red Bear → Pelt of Ralva", d: "เหนือจาก Highroad Cross ไปด่าน แล้วไปตะวันออกถึงทะเลสาบ" },
      { t: "i", s: "Church of the Crusade: Scadutree Fragment ×2", d: "แท่นหลังหม้อไฟหน้ารูปปั้น Marika — ตะวันตกเฉียงเหนือของ Highroad Cross" },
      { t: "b", s: "Fire Knight Queelign (ครั้งที่ 2) → Ash of War: Flame Skewer + Prayer Room Key", d: "บุกที่ Church of the Crusade" },
      { t: "q", s: "Forager Brood บาดเจ็บนอกโบสถ์: วาง Warming Stone ข้างเขา พักแล้วกลับมา", d: "ได้ Forager Brood Cookbook [4] + Shadow Sunflower ×3" },
      { t: "i", s: "Moorth Ruins: Shattered Stone Talisman + Golden Arcs", d: "ศพบนหลังคาพังตะวันออกเฉียงใต้ของรูแรก / หีบบนขอบล่างในใต้ดินช่วงที่สอง (นักเวท 3 ตัว)" },
      { t: "q", s: "Dryleaf Dane ที่ Moorth Ruins → Dryleaf Arts + Dane's Hat", d: "ท้าด้วยท่าทาง May the Best Win" },
      { t: "i", s: "Scadutree Fragment ×4 รอบ Moorth Ruins", d: "Site of Grace / รูปปั้นค่ายตะวันตกเฉียงเหนือ / ศัตรูแบกหม้อทางใต้ใกล้รอยแยก / รูปปั้นหน้าถ้ำเหนือ" },
      { t: "i", s: "Bonny Village: Revered Spirit Ash, Bonny Butchering Knife, ท่าทาง O Mother", d: "แท่นตะวันตกเฉียงเหนือหลังหมาผี / ศพขวาเลยสะพานพัง / ศพทางเหนือของต้นส้ม — O Mother ใช้เปิด Scaduview" },
      { t: "w", s: "ข้ามสะพานตะวันออกของ Bonny Village แล้วไปเหนือจะทำลาย Great Rune ของ Miquella", d: "อาจเปลี่ยนบทสนทนาและเควส NPC" },
      { t: "r", s: "Bonny Gaol", d: "ข้ามสะพานไม้ทางใต้ของ Bonny Village ตามแนวกรง ทางเข้าด้านขวา" },
      { t: "i", s: "Bonny Gaol: ชุด Night, Shield of Night, Stalwart Horn Charm +2, Lost Ashes of War", d: "ศพข้างกิโยตินชั้นบน / ขอบหลัง Jar Innards / ศพบนบันไดลิงก่อนรูผนัง / หลังเสาห้อง Living Jar ใหญ่" },
      { t: "b", s: "Curseblade Labirith → Curseblade Meera", d: "บอสของ Bonny Gaol" },
      { t: "r", s: "Ruined Forge of Starfall Past", d: "ตะวันตกเฉียงใต้ของ Moorth Ruins ตามทางไป Fort of Reprimand — อาคารซ้อนกันมีเตาไฟ 2 อัน" },
      { t: "i", s: "Starfall Past: Smithscript Spear, Smithscript Cirque, Smithing Talisman, Ancient Meteoric Ore Greatsword + Ancient Dragon Smithing Stone", d: "ฝั่งตรงข้ามคันโยกแรก / ศพข้างน้ำตกน้ำเสีย / ห้องทางตันหลัง Fire Blob / แท่นในห้องเล็ก กระโดดข้ามประตูเหล็กก่อนปิด" },
      { t: "r", s: "Fort of Reprimand", d: "ทางใต้จาก Moorth Ruins" },
      { t: "i", s: "Fort of Reprimand: Flamedrake Talisman +3, Messmer Soldier Ashes, Battlefield Priest's Cookbook [2], Iris of Occultation", d: "หีบเลยกรงในห้องทหาร / ข้างหลุมศพหลังป้อม / หีบบนหอตะวันตกเฉียงใต้ / Omenkiller ในห้องใต้ดิน" },
      { t: "b", s: "Black Knight Edredd → Ash of War: Aspects of the Crucible: Wings", d: "Fort of Reprimand" },
      { t: "r", s: "Cathedral of Manus Metyr: Count Ymir", d: "ผ่าน Rabbath's Rise ใช้ Church District Highroad แล้วลงใต้ — Ymir ให้ Hole-Laden Necklace และ Ruins Map สอนเวท Carian" },
      { t: "i", s: "Greater Potentate's Cookbook [4]", d: "ศพที่มีศัตรูล้อมใกล้ Cathedral" },
      { t: "i", s: "Rabbath's Rise: Rabbath's Cannon + Spellmachinist's Bell Bearing", d: "หีบยอดหอ (ขี่ Torrent ขึ้นลมพัด) / ศพชั้นล่างของยอดลับ — Furnace Golem ระหว่างทาง → Furnace Visage" }
    ]
  },
  {
    id: "x05", title: "DLC 5: Shadow Keep และ Messmer", lv: "Blessing 8–12", part: "dlc",
    steps: [
      { t: "b", s: "Golden Hippopotamus → Aspects of the Crucible: Thorns + Scadutree Fragment ×2", d: "ขึ้นลิฟต์จาก Site of Grace Shadow Keep Main Gate — บอสไม่บังคับ (ล้มแล้วสำรวจต่อได้สะดวกขึ้น และนับเป็นเงื่อนไขหนึ่งของเควส Thiollier)" },
      { t: "i", s: "Marika statue: Scadutree Fragment + Fire Knight's Seal", d: "หลังระบายน้ำท่วมด้วยกลไกบันไดลิง" },
      { t: "i", s: "Church District: Mantle of Thorns, Somber [5], Iris of Occultation, Battlefield Priest's Cookbook [1]", d: "Lesser Ulcerated Tree Spirit ตัวแรกข้างต้นไม้ใหญ่ / ศพข้างต้นไม้ / Tree Spirit ตัวที่สองฝั่งตะวันออก / แท่นโบสถ์ชั้นบน" },
      { t: "i", s: "Tree-Worship Sanctum: Iris of Grace + Marika's Rune", d: "ฐานรูปปั้นกลาง / ศพใต้ Sanctum" },
      { t: "i", s: "Main Plaza: Main-gauche, Talisman of Lord's Bestowal, Golden Vow, Somber [8], Domain of Dragons Painting", d: "ห้องบันได / ข้างต้นไม้ทอง / ห้องอาหารหลัง Black Knight 3 ตัว / ทางตันบันไดลิงโซนเรือ / หลังน้ำตกและกำแพงลวงตา" },
      { t: "q", s: "Prayer Room: มอบ Iris of Occultation หรือ Iris of Grace ให้ Queelign", d: "Occultation → Queelign's Greatsword / Grace → Fire Knight Queelign Spirit Ash (ต้องมี Prayer Room Key)" },
      { t: "w", s: "สัญลักษณ์เรียกหน้าเรือไฟไหม้: เลือกช่วย Leda หรือ Hornsent (ได้ได้แค่ฝั่งเดียว)", d: "ต้องทำก่อนเข้าห้อง Messmer — Leda: Falx + ชุด Hornsent / Hornsent: Ash of War: Swift Slash + Leda's Rune" },
      { t: "i", s: "Storehouse Back Section: Somber [9], Carian Thrusting Shield, Fire Serpent", d: "ศพขุนนางขวาทันทีที่เข้า / ศพหลังบันไดลิง / ศพบนระเบียง" },
      { t: "i", s: "Storehouse Loft: Wrath from Afar, Fire Knight Hilde, Scadutree Fragment", d: "กระโดดจากเฟืองยักษ์ / บนลิฟต์ (กระโดดจากหลังคาลิฟต์ให้จังหวะดี) / ห้องข้าง Site of Grace Loft" },
      { t: "i", s: "First Floor: Ash of War: Wall of Sparks, Battlefield Priest's Cookbook [4], Iris of Grace", d: "ศพแขวนราวระเบียง / ห้องลับหลังกำแพงลวงตาห้องเหนือ / ห้อง Living Jar ฝั่งตะวันตก" },
      { t: "q", s: "Ansbach (First Floor) และ Freyja (Seventh Floor)", d: "มอบ Secret Rite Scroll (Fourth Floor) ให้ Ansbach → Letter for Freyja → ให้ Freyja ได้ Golden Lion Shield" },
      { t: "r", s: "ปริศนา Specimen Storehouse", d: "ชั้น 2 ดึงคันโยกผนังตะวันตกเฉียงเหนือ (ห้อง Boltdrake) / ชั้น 6 ดึงคันโยกผนังใต้ กลไกกลางยกขึ้นพร้อมร่างตัวอย่าง" },
      { t: "i", s: "Boltdrake Talisman +3, Dueling Shield, Pearldrake Talisman +3, Revered Spirit Ash ×2", d: "ชั้น 2 กระโดดจากราว / ชั้น 3 ใกล้ปลายสะพาน / ชั้น 3 บนร่างตัวอย่างหลังดึงคันโยกชั้น 6 / ชั้น 3 และชั้น 7 บนร่างตัวอย่างที่แขวน" },
      { t: "i", s: "Fourth Floor: Scadutree Fragment + Secret Rite Scroll", d: "ห้อง Site of Grace / ห้องข้างบันได" },
      { t: "b", s: "Fire Knight (สะพานใกล้ Dark Chamber) → Winged Serpent Helm + Ash of War: Flame Spear", d: "Scadutree Fragment ที่ประตูก่อน Dark Chamber" },
      { t: "i", s: "Impenetrable Thorns", d: "ศพบนแท่นล่าง กระโดดจากขอบเลยสะพาน Kood" },
      { t: "b", s: "Messmer the Impaler → Remembrance of the Impaler + Messmer's Kindling", d: "Dark Chamber — เรียก Hornsent ได้, ใส่ของกันไฟ; Kindling ใช้เผา Sealing Tree" },
      { t: "b", s: "Commander Gaius → Remembrance of the Wild Boar Rider", d: "นอก Back Gate (ไปจาก Church District) — แพ้ธาตุศักดิ์สิทธิ์" },
      { t: "r", s: "Castle Watering Hole", d: "โลงศพหลังกำแพงลวงตาระหว่างคบไฟ 2 อันข้างห้อง Domain of Dragons Painting — ไป Ruins of Unte และแม่น้ำ" }
    ]
  },
  {
    id: "x06", title: "DLC 6: Scaduview, Scadutree Avatar และ Hinterland", lv: "Blessing 10–14", part: "dlc",
    steps: [
      { t: "r", s: "เปิดทาง Scaduview", d: "Site of Grace Shadow Keep, Back Gate — เปิด Summoning Pool ในห้องเล็ก แล้วทำท่า O Mother ที่แท่นบูชา" },
      { t: "i", s: "Scadutree Fragment", d: "แท่นในห้อง Back Gate (หลังทำท่า O Mother แท่นเลื่อน)" },
      { t: "b", s: "Scadutree Avatar → Miquella's Great Rune + Remembrance of the Shadow Sunflower", d: "Scadutree Base ผ่าน Tree-Worship Sanctum แล้วไปเหนือ — Critical หลังทำลายท่าลด HP เฟสถัดไป 30%" },
      { t: "i", s: "Scaduview: Sharpshot Talisman, Gravitational Missile, Golden Braid", d: "ในพื้นที่ Scaduview (wiki ไม่ระบุจุด)" },
      { t: "r", s: "Finger Ruins of Dheo (ผ่าน Hinterland)", d: "อุโมงค์ลับไป Hinterland มี Tree Sentinel 2 ตัวบนทาง ขี่ม้าวิ่งผ่านได้" },
      { t: "q", s: "สั่นระฆังที่ Finger Ruins of Dheo → Cerulean Seed Talisman +1", d: "กลับไปหา Count Ymir รับ Ruins Map (3rd) — ระวัง Black Lamprey ยิงกระสุนติดตาม" }
    ]
  },
  {
    id: "x07", title: "DLC 7: Rauh Base และ Ancient Ruins of Rauh", lv: "Blessing 12–16", part: "dlc",
    steps: [
      { t: "r", s: "Rauh Base", d: "จาก Moorth Ruins ไปตะวันออกถึงทะเลสาบเล็ก เข้าอุโมงค์ในถ้ำ ออกขวาสู่หนอง ไปช่องว่างใหญ่ในกำแพงเขา" },
      { t: "i", s: "Rauh Base: Two-Headed Turtle Talisman, Antiquity Scholar's Cookbook [1], Map: Rauh Ruins", d: "ในพื้นที่ Rauh Base" },
      { t: "b", s: "Rugalea the Great Red Bear / Death Knight", d: "Rauh Base — เรียก Redmane Freyja ช่วยสู้หมีได้" },
      { t: "i", s: "Temple Town Ruins: Two-Handed Sword Talisman, Revered Spirit Ash, Scadutree Fragment, Somber [3]", d: "หีบบนบันไดเลย Horned Warrior สะพานตะวันตกเฉียงเหนือ / ส่วนใต้ / ศพเลยซุ้มใต้หลังคาพัง / ผนังตะวันตกฝั่งเหนือ" },
      { t: "r", s: "Taylew's Ruined Forge", d: "จาก Ancient Ruins Base ไปเหนือผ่านค่ายเล็ก ทางเข้ามีเตาไฟจุด" },
      { t: "i", s: "Taylew's Forge: Smithscript Axe, Smithscript Greathammer, Smithscript Shield, Ancient Dragon Smithing Stone", d: "โซน Golem Smith แรก / ข้างรูปปั้นแตกหลัง Lava Slime / โซนบน / ระเบียงหลัง Golem Smith 2 ตัว" },
      { t: "i", s: "Taylew the Golem Smith (Spirit Ash)", d: "แท่นบูชาปลายดันเจี้ยน" },
      { t: "r", s: "Ancient Ruins of Rauh", d: "จาก West Rampart ใน Shadow Keep ผ่านซุ้มเล็กขวาของสะพาน ขึ้นบันไดวนและลิฟต์" },
      { t: "i", s: "Rauh: Fine Crucible Feather Talisman, Talisman of All Crucibles, Mottled Necklace +2", d: "รากหนาหลังเสาที่สาม / หีบผ่านรูสี่เหลี่ยมซ้ายอาคาร / หีบบนบันไดหิน (กระโดด Spiritspring)" },
      { t: "i", s: "Rauh: Ash of War: Dryleaf Whirlwind, Pest-Thread Spears, Divine Bird Feathers, Aspects of the Crucible: Bloom", d: "ข้างน้ำตก (เดินตกขอบเสา) / ศพหลังบันไดใหญ่ / ศพในน้ำเลยศาลาที่สอง / ศพใกล้ดอก Miranda ยักษ์" },
      { t: "i", s: "Rauh: Spider Scorpion Ashes, Stone-Sheathed Sword, Bondstone", d: "ห้องแมงป่องแขวน / หอข้าม Unseen Bridge / ห้องหลังกำแพงลวงตา (มี Antiquity Scholar's Cookbook [2])" },
      { t: "i", s: "Rauh: Revered Spirit Ash ×3 + Scadutree Fragment ×4 + Somber [1], [6], [8], [9]", d: "ศาลาที่ Horned Warrior เฝ้า, Shadowpot 2 ตัว / Hippopotamus, ศัตรูแบกโถ, แท่นตะวันตกเฉียงเหนือ, ข้างไม้กางเขน East" },
      { t: "b", s: "Fire Knight → Salza's Hood + Rain of Fire / Lesser Crucible Knight → Devonia's Hammer", d: "ปลายสะพานแรก / ใกล้น้ำตก" },
      { t: "w", s: "Hornsent อาจบุกที่ฐานบันได (ถ้าเรียกเขาช่วยสู้ Messmer)", d: "ได้ Falx และชุด Hornsent" },
      { t: "b", s: "Romina, Saint of the Bud → Remembrance of the Saint of the Bud", d: "Church of the Bud — แพ้ไฟและน้ำแข็ง, เรียก Dryleaf Dane ได้ที่หน้าทางเข้า" },
      { t: "w", s: "หลังล้ม Romina: ใช้ Messmer's Kindling เผา Sealing Tree ทางใต้ของโบสถ์ → Enir-Ilim", d: "จบเควส NPC ก่อน" }
    ]
  },
  {
    id: "x08", title: "DLC 8: แม่น้ำใต้ Shadow Keep และ Abyssal Woods", lv: "Blessing 12–16", part: "dlc",
    steps: [
      { t: "i", s: "Ruins of Unte: Giant Golden Arc, Stone-Sheathed Sword, Revered Spirit Ash, Lost Ashes of War", d: "หีบในอาคารสวนดอกไม้ (โยน Hefty Furnace Pot ใส่หัว Furnace Golem ที่ขวางทาง) / แท่นลานดอกไม้" },
      { t: "i", s: "Village of Flies: Man-Fly Ashes + Revered Spirit Ash", d: "จาก Recluses' River Downstream ไปใต้ ชิดผนังตะวันตก — ยอดหมู่บ้าน (นักเวทเงา 2 ตัว) / แท่นตะวันตก" },
      { t: "r", s: "Darklight Catacombs", d: "ตามแม่น้ำจาก Recluses' River Upstream/Downstream ลงหน้าผาใต้สู่ป่ามืด ประตูอยู่ระหว่างเตาไฟผี 2 อัน" },
      { t: "i", s: "Darklight Catacombs: Viridian Amber Medallion +3, ชุด Death Knight, Bigmouth Imp Ashes", d: "หีบในห้องหลังกระโดดจากราว / ศพทางเดินเหนือ / หีบหลังดึงคันโยก (อย่าฆ่า Bigmouth Imp ยักษ์ก่อน)" },
      { t: "b", s: "Jori, Elder Inquisitor → Barbed Staff-Spear", d: "เปิด Forsaken Graveyard และ Abyssal Woods — Map: Abyss ที่เสาเรืองแสงทางใต้ของบอส" },
      { t: "w", s: "Abyssal Woods: ใช้ม้าไม่ได้ ต้องย่องหลบ Madding Hand", d: "" },
      { t: "i", s: "Abyssal Woods: Scadutree Fragment ×4+, Aged One's Exultation, Dryleaf Seal", d: "แท่น Abandoned Church 2 อัน, เหนือ Site of Grace, ใกล้น้ำตก / Aging Untouchable ใกล้โบสถ์ / ทางลงจาก Recluses' River" },
      { t: "r", s: "Midra's Manse", d: "ภาพวาดซ้ายใน Manse Hall เปิดทางลับ" },
      { t: "i", s: "Midra's Manse: Nanaya's Torch, Mad Craftsman's Cookbook [3], Revered Spirit Ash ×2", d: "ระเบียงผ่านคันโยกและชั้นหนังสือ / ห้องมืดที่มีหนูบนคาน / Inquisitor ห้องห้องสมุดชั้นบน และบนโคมระย้า" },
      { t: "b", s: "Midra, Lord of Frenzied Flame → Remembrance of the Lord of Frenzied Flame", d: "สู้ร่างมนุษย์ก่อน แล้วจึงร่างจริง" }
    ]
  },
  {
    id: "x09", title: "DLC 9: Southern Shore — Cerulean Coast, Charo's และ Metyr", lv: "Blessing 12–18", part: "dlc",
    steps: [
      { t: "r", s: "Cerulean Coast", d: "จาก Pillar Path ใต้ Castle Ensis ตามหน้าผาและถ้ำ Ellac River สู่ชายฝั่งดอกไม้สีฟ้า" },
      { t: "i", s: "Cerulean Coast: Scadutree Fragment ×2, Map: Southern Shore, Spirit Sword, Star-Lined Sword", d: "ถ้ำตะวันตกที่ Demi-Human Chief เฝ้า และ Cerulean Coast Cross" },
      { t: "b", s: "Ghostflame Dragon / Dancer of Ranah / Demi-Human Queen Marigga", d: "ขี่ม้าผ่านมังกรได้" },
      { t: "r", s: "Stone Coffin Fissure (หลังทำลาย Great Rune ของ Miquella)", d: "ลงหลุมใหญ่ปลายแหลม ตะวันตกเฉียงใต้ของ Cerulean Coast Cross" },
      { t: "i", s: "Stone Coffin Fissure: Velvet Sword of St. Trina, Scadutree Fragment, St. Trina Disciple's Cookbook [3]", d: "ถ้ำสั้นชั้นล่าง / Fissure Cross / ในถ้ำหลัง Putrescent Knight" },
      { t: "b", s: "Misbegotten Crusader (วิญญาณ) → Multilayered Ring of Light", d: "ใน Stone Coffin Fissure" },
      { t: "b", s: "Putrescent Knight → Remembrance of Putrescence", d: "กระโดดลงผาหน้า Fissure Depths — เรียก Thiollier ได้ถ้าเริ่มเควสแล้ว" },
      { t: "q", s: "Garden of Deep Purple: ดอกไม้สีม่วงสว่างเริ่มเควส St. Trina และ Thiollier", d: "หลังล้ม Putrescent Knight" },
      { t: "q", s: "Finger Ruins of Rhia: สั่นระฆัง → Crimson Seed Talisman +1", d: "จาก Cerulean Coast Cross ตามชายฝั่งขึ้นทางลาด — กลับไปหา Ymir รับ Ruins Map (2nd) + Beloved Stardust" },
      { t: "r", s: "Charo's Hidden Grave", d: "จาก Grand Altar of Dragon Communion ปีนเท้ามังกรตาย ลงทางลาดตะวันตกเฉียงใต้สู่ทุ่งดอกแดง" },
      { t: "i", s: "Charo's: Scadutree Fragment, Spirit Glaive, Ash of War: Ghostflame Call, Gravebird Ashes, Tibia's Cookbook", d: "Lesser Golden Hippopotamus / ในพื้นที่ Charo's" },
      { t: "b", s: "Death Rite Bird / Tibia Mariner / Furnace Golem", d: "บอสสนามใน Charo's Hidden Grave" },
      { t: "r", s: "Lamenter's Gaol", d: "ตะวันตกเฉียงใต้ของ Charo's ผ่านน้ำตกและ Spirit Eel ปากถ้ำตามผนังเขา" },
      { t: "i", s: "Lamenter's Gaol: Gaol Upper/Lower Level Key, Chilling Perfume Bottle, Clarifying Horn Charm +2, Lamenting Visage", d: "หีบห้องที่สอง / หีบส่วนน้ำแข็งตะวันตกเฉียงใต้ / ห้องใกล้ทางเข้าน้ำแข็ง / ศพข้างทางตัน / ห้องหลังกำแพงลวงตา (กุญแจล่าง)" },
      { t: "b", s: "Lamenter → Lamenter's Mask", d: "ประตูล็อกในห้องโถเหนือสุด แล้วลงบันไดลิง" },
      { t: "r", s: "Finger Ruins of Miyr", d: "หลังสั่นระฆังครบ 2 ที่ ตรวจบัลลังก์ใน Cathedral of Manus Metyr (ตอน Ymir ไม่อยู่) มีบันไดเชือก" },
      { t: "b", s: "Swordhand of Night Anna (ผู้บุก) → Claws of Night", d: "Finger-Weaver's Cookbook [2] ที่ศพทางเดินล่างซ้าย" },
      { t: "b", s: "Metyr, Mother of Fingers → Remembrance of the Mother of Fingers", d: "ผ่าน Summoning Pool และระฆังแขวน — จุดอ่อนที่ท้อง" },
      { t: "q", s: "มอบ Iris of Grace ให้ Jolan ที่ Cathedral → Sword of Night แล้วสู้ Count Ymir → ชุด High Priest + Maternal Staff", d: "Jolan and Anna Spirit Ash อยู่บนยอดลับของ Rabbath's Rise" }
    ]
  },
  {
    id: "x10", title: "DLC 10: Jagged Peak และ Bayle the Dread", lv: "Blessing 14–18", part: "dlc",
    steps: [
      { t: "r", s: "Grand Altar of Dragon Communion", d: "จาก Dragon's Pit Terminus ไปตะวันออกถึงน้ำที่มี Jagged Peak Drake หลับ เลือกทางใต้" },
      { t: "q", s: "Dragon Communion Priestess", d: "แลก Dragon Heart เป็นเวทมังกร DLC — Flowerstone Gavel หลังล้ม Bayle" },
      { t: "r", s: "Jagged Peak", d: "จาก Dragon's Pit Terminus ไปตะวันออกเฉียงใต้ผ่าน Drake ขึ้นเหนือผ่านเสา ใช้ Spiritspring ข้ามสะพาน" },
      { t: "b", s: "Jagged Peak Drake ×หลายตัว / Ancient Dragon Senessax", d: "ระหว่างทางขึ้นเขา" },
      { t: "i", s: "Scadutree Fragment", d: "ศพเลย Spiritspring 2 อัน" },
      { t: "q", s: "Igon: สัญลักษณ์เรียกซ้ายมือเมื่อเข้าลาน Bayle", d: "จำเป็นต่อการจบเควส Igon — ไม่เพิ่ม HP บอส" },
      { t: "b", s: "Bayle the Dread → Heart of Bayle", d: "Jagged Peak Summit ผ่านซุ้มหินสู่ปล่องภูเขาไฟ" }
    ]
  },
  {
    id: "x11", title: "DLC 11: Enir-Ilim และ Promised Consort Radahn", lv: "Blessing 18–20", part: "dlc",
    steps: [
      { t: "r", s: "เผา Sealing Tree ด้วย Messmer's Kindling", d: "Ancient Ruins of Rauh ใต้ Church of the Bud — ฉากคัตซีนพาไป Enir-Ilim" },
      { t: "i", s: "Somber [9] + Somber [5]", d: "ศพตอนมาถึง / ศพขึ้นบันไดข้าง First Rise" },
      { t: "i", s: "Revered Spirit Ash ×3", d: "กลางลาน / ห้อง Man-Fly ข้างรากไม้ (2 อัน)" },
      { t: "i", s: "Spira + Scadutree Fragment", d: "แท่นบนแพลตฟอร์มจากกิ่งไม้ข้างบันได Spiral Rise / แท่นบนยอดบันได Spiral Rise" },
      { t: "i", s: "Euporia + Scadutree Fragment (Belurat ลับ)", d: "ทางลับจาก Enir-Ilim กลับ Belurat — ศพข้างแท่นข้ามสะพานหลังประตู / ฐานรูปปั้นคลุมผ้าในลาน" },
      { t: "i", s: "Horned Warrior Ashes, Horned Warrior's Greatsword, Somber Ancient Dragon Smithing Stone, Scadutree Fragment", d: "หลัง Spiral Rise และ Cleansing Chamber Anteroom (Divine Beast Warrior ดรอปดาบ)" },
      { t: "w", s: "การต่อสู้กับ Needle Knight Leda และพวกพ้อง", d: "Cleansing Chamber Anteroom บนทางไป Gate of Divinity — ได้อุปกรณ์ของ NPC แต่ละคนหลังกลับโลก; Ansbach และ Thiollier เรียกได้ข้างประตูหมอกของ Radahn (ขึ้นบันไดจาก Divine Gate Front Staircase)" },
      { t: "w", s: "แนะนำ Scadutree Blessing 18–20 และได้ Miquella's Great Rune (จาก Scadutree Avatar) ก่อนสู้", d: "Golden Vow ทั้งสองเฟส, Black Flame's Protection เฟสแรก" },
      { t: "b", s: "Promised Consort Radahn → Remembrance of a God and a Lord", d: "ขึ้นบันไดจาก Divine Gate Front Staircase — เฟส 2 เริ่มที่ HP ต่ำกว่า 65%" },
      { t: "q", s: "หลังบอส: Ansbach ทิ้ง Obsidian Lamina + Furious Blade of Ansbach + ชุดของเขา (ถ้ายังมีชีวิต)", d: "" }
    ]
  }
]);
