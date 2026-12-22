/* Walkthrough คาบสมุทรร่ำไห้ + ปราสาท Stormveil (อ้างอิง Fextralife wiki, ธ.ค. 2026)
   ไม่รวมวัตถุดิบคราฟต์และ Golden Rune */
window.ER_DATA = Object.assign(window.ER_DATA || {}, {
  walkWeepStorm: [
    {
      id: "w01", title: "คาบสมุทรร่ำไห้ 1: ฝั่งเหนือและตะวันออก", lv: "15–30", part: "base",
      steps: [
        { t: "r", s: "ข้าม Bridge of Sacrifice ทางใต้ของลิมเกรฟ", d: "ระวังทหาร Godrick ยิงปืนใหญ่บนสะพาน — มี Site of Grace ฝั่งใต้" },
        { t: "i", s: "Bridge of Sacrifice: Stonesword Key", d: "บนสะพาน ข้างแนวกั้นไม้ฝั่งใต้" },
        { t: "q", s: "พบ Irina ทางใต้ของสะพาน รับ Irina's Letter", d: "นำจดหมายไปให้ Edgar พ่อของเธอที่ Castle Morne" },
        { t: "i", s: "Map Fragment (Weeping Peninsula)", d: "ตามถนนหลักลงใต้ กลางทุ่งโล่ง" },
        { t: "i", s: "Church of Pilgrimage: Sacred Tear", d: "ศพในโบสถ์ ใกล้รูปปั้นใหญ่ข้าง Site of Grace" },
        { t: "r", s: "Earthbore Cave", d: "ทางเหนือของคาบสมุทร — จาก Lookout Tower ลงเขาไปทางตะวันตกตามหน้าผา (มี Site of Grace ในถ้ำ)" },
        { t: "b", s: "Runebear → Spelldrake Talisman", d: "นอนหลับอยู่ในห้องบอส ของอยู่ที่ศพ 2 ศพหลังสู้" },
        { t: "r", s: "Tombsward Catacombs", d: "ใต้ Church of Pilgrimage ไปทาง Minor Erdtree — ประตูซ่อนหลังเสาหินบนเชิงเขา" },
        { t: "i", s: "Tombsward Catacombs: Nomadic Warrior's Cookbook [9]", d: "ห้องที่ปิดด้วยรูปปั้น Imp (ใช้ Stonesword Key 1 อัน หรือข้ามไปก็ได้)" },
        { t: "i", s: "Tombsward Catacombs: Prattling Pate \"Thank you\"", d: "ห้องสุดท้ายของช่วงแรก เลยรูปปั้นพ่นไฟ" },
        { t: "b", s: "Cemetery Shade → Lhutel the Headless", d: "บอสของ Tombsward Catacombs" },
        { t: "b", s: "Erdtree Avatar → Opaline Bubbletear + Crimsonburst Crystal Tear", d: "จาก Tombsward Catacombs ไปทางตะวันออกแล้วขึ้นเนินลงใต้ — ยืนหน้า Minor Erdtree" },
        { t: "r", s: "Impaler's Catacombs", d: "ประตูบนหน้าผาใหญ่ฝั่งตะวันออก เดินเลียบขอบหน้าผา — ด้านในเปิดประตูด้วยคันโยกบนบันไดปลายทางน้ำใต้ดิน" },
        { t: "i", s: "Impaler's Catacombs: Prattling Pate \"Please help\"", d: "ทางน้ำชั้นล่าง ตามทางที่มี Putrid Corpse" },
        { t: "b", s: "Erdtree Burial Watchdog → Demi-Human Ashes", d: "บอสของ Impaler's Catacombs" },
        { t: "i", s: "Stonesword Key", d: "ศพนั่งบนเก้าอี้ ทางตะวันออกเฉียงเหนือของคาบสมุทร" },
        { t: "i", s: "Golden Seed", d: "ใต้ต้นไม้เรืองแสงบนสันเขาข้างถนนไป Castle Morne ตะวันตกเฉียงใต้ของ Map Fragment" },
        { t: "i", s: "Ailing Village: Flame Crest Wooden Shield", d: "ศพในกระท่อมฝั่งเหนือของหมู่บ้าน" },
        { t: "i", s: "Callu Baptismal Church: Sacred Tear + The Flame of Frenzy", d: "ใต้ Ailing Village — Sacred Tear หน้ารูปปั้นปลายโบสถ์, เวทอยู่ข้างเสาด้านซ้าย" },
        { t: "r", s: "Oridys's Rise: ฆ่าเต่าผี 3 ตัวเพื่อเปิดหอคอย", d: "กระโดด Spiritspring ตะวันออกของ Castle Morne Rampart — เต่าอยู่ (1) ทางเหนือตรงข้ามประตู (2) ในพุ่มไม้ซ้ายบันได (3) ในบ่อน้ำตะวันตกเฉียงใต้ ล่องหนจนกว่าจะโดนตี" },
        { t: "i", s: "Oridys's Rise: Memory Stone", d: "หีบบนยอดหอคอย (ขึ้นบันไดลิง เลี้ยวขวา ขึ้นบันได)" },
        { t: "b", s: "Night's Cavalry → Ash of War: Barricade Shield + Nightrider Flail", d: "ถนนทางตะวันตกของ Site of Grace Castle Morne Rampart — กลางคืนเท่านั้น" },
        { t: "r", s: "Nomadic Merchant", d: "ข้าง Site of Grace Castle Morne Rampart — ขายชุดเกราะ ลูกธนู และของใช้ทั่วไป" }
      ]
    },
    {
      id: "w02", title: "คาบสมุทรร่ำไห้ 2: ฝั่งตะวันตกและดันเจี้ยน", lv: "20–35", part: "base",
      steps: [
        { t: "r", s: "Morne Tunnel", d: "จาก Site of Grace South of the Tower ไปตะวันตก อ้อมภูเขาลงใต้ ผ่านดงดอกพิษ — ลงลิฟต์ไปชั้นใต้ดิน" },
        { t: "i", s: "Morne Tunnel: Smithing Stone [1] ×9 + Somber Smithing Stone [1] ×3", d: "ตามผนังเหมืองและศพคนงาน — Somber 1 ก้อนอยู่หลังประตูไม้ด้านขวาก่อนห้องบอส" },
        { t: "b", s: "Scaly Misbegotten → Rusted Anchor", d: "มินิบอสของ Morne Tunnel" },
        { t: "r", s: "Tombsward Cave (ต้องมี Torch)", d: "หน้าผาในป่าทางใต้ของ Weeping Evergaol มีกองไฟจุดอยู่ที่ทางเข้า" },
        { t: "i", s: "Tombsward Cave: Nomadic Warrior's Cookbook [8]", d: "กลางกองศพที่มี Rat และ Giant Rat เฝ้า" },
        { t: "i", s: "Tombsward Cave: Furlcalling Finger Remedy", d: "ศพข้างทางเข้าอีกทางนอกเส้นทางตรง" },
        { t: "b", s: "Miranda the Blighted Bloom → Viridian Amber Medallion", d: "ผ่านหมอกเหลืองหลังถ้ำพิษ" },
        { t: "b", s: "Weeping Evergaol: Ancient Hero of Zamor → Radagon's Scarseal", d: "ระหว่าง Fourth Church of Marika กับ Tombsward Ruins — ใช้ Stonesword Key ที่กลไกกลางวง" },
        { t: "i", s: "Fourth Church of Marika: Sacred Tear", d: "บนพื้นหน้าแท่นบูชา — Mausoleum Soldier 2 ตัวเฝ้าทางเข้า" },
        { t: "i", s: "Tombsward Ruins: Winged Scythe", d: "หีบในห้องเล็กปลายโถงมืดใต้ซาก (บันไดกลาง) มี Page 2 ตัวเฝ้า — ใช้ Torch" },
        { t: "i", s: "Witchbane Ruins: Ambush Shard", d: "ศพด้านขวาของห้องหลังลงบันไดและผ่านประตู" },
        { t: "w", s: "Witchbane Ruins: ร่างของ Sellen ถูกตรึงในห้องใต้ดิน — ห้ามตีเธอ", d: "เกี่ยวกับเควส Sellen ช่วงหลัง (Jerren จะมาที่นี่หลังล้ม Radahn)" },
        { t: "r", s: "Isolated Merchant's Shack (ตะวันตกเฉียงใต้)", d: "ขาย Zweihander, Lantern, Lost Ashes of War, Stonesword Key (3 อัน) และ Note: Walking Mausoleum" },
        { t: "w", s: "Tower of Return: หีบบนยอดหอเป็นกับดักวาร์ปไป Leyndell", d: "ศัตรูที่นั่นแรงมาก วาร์ปกลับได้ทันทีจากแผนที่" }
      ]
    },
    {
      id: "w03", title: "คาบสมุทรร่ำไห้ 3: Castle Morne", lv: "25–35", part: "base",
      steps: [
        { t: "i", s: "Smithing Stone [2]", d: "Rotten Stray ใกล้กองไฟแรก ขึ้นบันได" },
        { t: "i", s: "Smithing Stone [1] ×3", d: "ศพนั่งหลังต้นไม้ ใกล้ Lesser Pumpkin Head" },
        { t: "i", s: "Claymore", d: "หีบในคลังอาวุธ ซ้ายของประตู" },
        { t: "i", s: "Twinblade Talisman", d: "หีบบนยอดหอ ขึ้นบันไดลิงหลังโซนห้องขัง" },
        { t: "i", s: "Whip", d: "ศพในห้องขังที่มีหนู ฝั่งตะวันออก" },
        { t: "i", s: "Smithing Stone [2] ×2 + Smithing Stone [2]", d: "ศพปลายทางเดินหลังลงบันไดลิง / ศพบนคานแคบฝั่งตะวันออก" },
        { t: "i", s: "Steel-Wire Torch + Furlcalling Finger Remedy", d: "ศพซ้ายของแท่นประหาร มี Misbegotten 2 ตัวเฝ้า / ศพข้างแท่นประหาร" },
        { t: "q", s: "Edgar นั่งบนม้านั่งบนกำแพงปราสาท — มอบ Irina's Letter", d: "ได้ Sacrificial Twig — เควสของเขาต่อกับ Irina" },
        { t: "i", s: "Stonesword Key", d: "ศพบนแท่นไม้ใต้รั้วหินพัง ใกล้ Site of Grace Behind the Castle" },
        { t: "i", s: "Somber Smithing Stone", d: "ริมน้ำ ก่อนถึงหมอกทองของห้องบอส" },
        { t: "b", s: "Leonine Misbegotten → Grafted Blade Greatsword", d: "จาก Site of Grace Beside the Rampart Gaol ข้ามสะพานไม้ไปหอคอยตะวันตกเฉียงใต้ ลงบันไดลิงสู่ชายหาด แล้วไปทางใต้" }
      ]
    },
    {
      id: "s01", title: "ปราสาท Stormveil 1: หน้าผาข้าง ห้องเก็บไวน์ และ Rampart Tower", lv: "20–35", part: "base",
      steps: [
        { t: "q", s: "Gatekeeper Gostoc แนะนำให้ใช้ทางข้าง", d: "ปฏิเสธก็ได้ เขาจะเปิดประตูหลักให้ (ประตูหลักมีปืนใหญ่ยิงหนัก)" },
        { t: "i", s: "Stormveil Cliffside: Smithing Stone [2]", d: "ที่สูงด้านซ้ายบน ขึ้นทางขั้นกำแพงพัง" },
        { t: "i", s: "Smithing Stone [3]", d: "ศพตรงรังนก Warhawk หลังจัดการนก" },
        { t: "i", s: "Marred Leather Shield + Hookclaws", d: "ศพบนแท่นแคบระหว่างทางไปห้องเก็บไวน์ / มุมซ้ายชั้นแรกของห้องเก็บไวน์" },
        { t: "b", s: "Banished Knight ในห้องมืด → Curved Sword Talisman + Rusty Key", d: "หีบซ้ายและศพที่มุมห้อง — Rusty Key ใช้เปิดประตูล็อกชั้นสองของห้องเก็บไวน์" },
        { t: "i", s: "Brick Hammer", d: "ศพบนขอบหลังทหารยามคนที่สองบนกำแพงชั้นบน" },
        { t: "r", s: "Site of Grace Rampart Tower", d: "ชั้นสอง ห้องใหญ่ด้านซ้าย — ปลดล็อกแล้วค่อยมอบ Chrysalids' Memento ให้ Roderika ได้" },
        { t: "i", s: "หลังคา: Stonesword Key", d: "ศพที่ก้นช่องลึก หลังขอบหอคอยพัง" },
        { t: "i", s: "หลังคา: Smithing Stone [2] ×2 + Somber Smithing Stone [2]", d: "ศพบนขอบใหญ่ผ่านแผ่นไม้แคบ / ศพข้างรูปปั้นใกล้ประตูหมอกขาว" },
        { t: "i", s: "ประตู Imp บนหลังคา (Stonesword Key 1): Hawk Crest Wooden Shield, Misericorde, Iron Whetblade", d: "ห้องคลังอาวุธ หลังฆ่า Exile Soldier 2 ตัว — Iron Whetblade เปิดธาตุ Heavy/Keen/Quality" },
        { t: "b", s: "Grafted Scion (ห้องป้อม Key Master)", d: "ผ่านคลังอาวุธไป — มีทางลัดกลับ" },
        { t: "i", s: "Stonesword Key + หีบ", d: "แท่นฝั่งตะวันออกด้านบนของห้อง Grafted Scion มี Exile Soldier เฝ้า" },
        { t: "i", s: "Chrysalids' Memento", d: "บนกองศพในห้องข้างห้อง Grafted Scion (มี Troll ถูกแขวน) — มอบให้ Roderika ที่ Stormhill Shack" },
        { t: "i", s: "Highland Axe + Mimic's Veil", d: "ศพใต้ภาพวาดใหญ่กลางห้อง / หีบบนแท่นด้านขวาของห้องประชุม (Assembly)" },
        { t: "i", s: "Festering Bloody Finger + Nomadic Warrior's Cookbook [10]", d: "ศพใกล้บันไดลิงที่สองหลัง Banished Knight 2 ตัว / ขอบแท่นบนยอดบันไดลิงหลังสะพานแคบ" },
        { t: "q", s: "Sorcerer Rogier ในโบสถ์ปราสาท", d: "หลังห้อง Assembly — ขาย Ash of War: Glintstone Pebble, Carian Greatsword, Spinning Weapon; คุยให้หมดเพื่อเปิดเควส" },
        { t: "b", s: "Crucible Knight → Aspects of the Crucible: Horns", d: "ขอบกำแพงหลัง Teardrop Scarab ใกล้ Rampart Tower (ยาก ข้ามได้)" },
        { t: "i", s: "Ash of War: Storm Assault + Marred Wooden Shield", d: "Teardrop Scarab บนเส้นทางเดียวกับ Crucible Knight / ขอบที่กระโดดลงจากกำแพงด้านนอก" },
        { t: "i", s: "Claw Talisman", d: "ศพบนยอดบันไดหอสังเกตการณ์ บริเวณ Rampart Tower หลังฆ่า Exile Soldier" }
      ]
    },
    {
      id: "s02", title: "ปราสาท Stormveil 2: ลานกลาง ใต้ดิน และ Godrick", lv: "25–40", part: "base",
      steps: [
        { t: "b", s: "Lion Guardian → Somber Smithing Stone [1]", d: "ลานกลาง — วิ่งผ่านแถวอัศวินคุกเข่า" },
        { t: "r", s: "Site of Grace Liftside Chamber", d: "ห้องคลังที่มีคันโยกลิฟต์ ฝั่งลานกลาง" },
        { t: "i", s: "Wooden Greatshield + Smithing Stone [1] ×2", d: "ป้อมยามตะวันออกเฉียงเหนือของลาน ขึ้นบันได / ศพริมขอบใกล้ Liftside Chamber" },
        { t: "i", s: "Courtyard Stock Room (Stonesword Key 1): Godslayer's Seal + Godskin Prayerbook", d: "บันไดลงใต้ดินซ้ายสุดหลังซุ้มประตูลาน มีหนู 3 ตัว — ประตูหมอกขาวรูปปั้น Imp" },
        { t: "b", s: "Omen → Omen Cleaver", d: "ฝั่งเหนือของลาน — รูปปั้นแตกหน้าเขามี Smithing Stone [1] ×5 + [2] (ต้องให้ Troll ทุบ)" },
        { t: "i", s: "Prophecy Painting", d: "ห้องศึกษาฝั่งตะวันตกของลาน หลังสู้ Omen — ไปยืนตรงจุดในภาพใกล้ Church of Pilgrimage ได้ Warhawk Ashes" },
        { t: "i", s: "Ash of War: Stormcaller + Kukri", d: "Teardrop Scarab ในหลุมส่วนบน / ศพนั่งด้านซ้ายถัดไป" },
        { t: "q", s: "Nepheli Loux + Smithing Stone [1] ×4", d: "ห้องเล็กใกล้ Secluded Cell ข้างต้นไม้ Golden Seed — ศพมุมห้องมีหินตีเหล็ก" },
        { t: "w", s: "คุยกับ Nepheli ให้หมดก่อนสู้ Godrick", d: "ไม่เช่นนั้นจะเรียกเธอช่วยไม่ได้" },
        { t: "i", s: "Golden Seed", d: "ต้นไม้เรืองแสงใกล้ Troll ข้าง Secluded Cell (ใต้บันได)" },
        { t: "r", s: "Site of Grace Secluded Cell", d: "ห้องคลังเล็กข้างประตูหมอกทองของ Godrick" },
        { t: "r", s: "ทางใต้ดินลับ (Crypt)", d: "ทางลับเหนือประตูห้องที่มี Living Jar หรือกระโดดลงนอก Liftside Chamber (โดนดาเมจตก)" },
        { t: "i", s: "Crypt: Manor Towershield, Smithing Stone [1], [2] ×2, [3]", d: "ข้างบันไดห้องที่มี Commoner หลายตัว และตามทางเดินหลังค้างคาวยักษ์" },
        { t: "i", s: "Crypt: Rancorcall + Stonesword Key", d: "Teardrop Scarab ในทางใต้ดิน / ท่ามกลางศพในหลุมก่อนถึง Ulcerated Tree Spirit" },
        { t: "b", s: "Lesser Ulcerated Tree Spirit → Golden Seed", d: "ในหลุมใต้ดินลับ" },
        { t: "i", s: "Prince of Death's Pustule", d: "ศพด้านขวาเลยใบหน้ารากไม้ยักษ์ หลัง Tree Spirit" },
        { t: "b", s: "Godrick the Grafted → Godrick's Great Rune + Remembrance of the Grafted", d: "เรียก Nepheli ที่ป้ายหน้าห้องบอส — อย่าบุกเข้าไปถ้าไม่เห็นช่องว่างชัด ๆ" },
        { t: "i", s: "Shabriri Grape", d: "ข้างวิญญาณที่กำลังสวดมนต์ ห้องใต้ดินฝั่งตะวันตกของห้องบัลลังก์ (บันไดลิงด้านซ้าย)" },
        { t: "r", s: "วาร์ปไป Roundtable Hold", d: "พบ Two Fingers, Enia (แลก Remembrance), Hewg ช่างตีเหล็ก, Fia, D, Rogier" },
        { t: "i", s: "Arsenal Charm", d: "Nepheli ที่ Roundtable Hold (ห้องนอกห้องสมุด) หลังล้ม Godrick — คุยกับ Gideon แล้วพักที่ Site of Grace Godrick" },
        { t: "w", s: "คุยกับ Rogier ที่ Roundtable Hold ให้ครบก่อนเขาเสียชีวิต", d: "เควสของเขาเชื่อมกับ Ranni" },
        { t: "i", s: "สะพานสู่ Divine Tower of Limgrave: Boltdrake Talisman", d: "ศพพิงเสาซ้ายบนยอดบันได หลังซุ้มรูปปั้นเกราะ" },
        { t: "i", s: "Ash-of-War Scarab (หมวก) + Golem Greatbow (สุ่มดรอป)", d: "กระโดดลงหลังขอบสะพานก่อนถึง Waygate / จาก Golem ยิงธนูยักษ์บนสะพาน" },
        { t: "i", s: "Divine Tower of Limgrave: เปิดพลัง Godrick's Great Rune", d: "บนยอดหอคอย (ต้องล้ม Godrick แล้ว) — ใช้ Rune Arc เพื่อเปิดใช้ Great Rune" }
      ]
    }
  ]
});
