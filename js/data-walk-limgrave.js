/* Walkthrough ลิมเกรฟแบบละเอียด (อ้างอิง Fextralife wiki, ธ.ค. 2026)
   s = สิ่งที่ต้องทำ, d = ตำแหน่ง/รายละเอียด
   ไม่รวมวัตถุดิบคราฟต์ (ดอกไม้ เนื้อ กระดูก) และ Golden Rune */
window.ER_DATA = Object.assign(window.ER_DATA || {}, {
  walkLimgrave: [
    {
      id: "l01", title: "ลิมเกรฟ 1: จุดเริ่มต้น, Church of Elleh, Gatefront", lv: "1–12", part: "base",
      steps: [
        { t: "r", s: "แพ้ Grafted Scion ตามเนื้อเรื่อง แล้วตื่นที่ Stranded Graveyard", d: "เดินตามทางสู่ Cave of Knowledge เพื่อเรียนการเล่นพื้นฐาน (ไม่บังคับ)" },
        { t: "w", s: "ประตูหมอกใน Stranded Graveyard ต้องใช้ Stonesword Key 2 อัน", d: "คือ Fringefolk Hero's Grave — กลับมาทีหลัง (ดูบท ลิมเกรฟ 4)" },
        { t: "r", s: "ออกมาที่ The First Step คุยกับ White Mask Varré" },
        { t: "w", s: "Tree Sentinel ขี่ม้าลาดตระเวนบนถนนไป Church of Elleh — หลบไปก่อน", d: "ทางตะวันออกเฉียงเหนือของ The First Step" },
        { t: "i", s: "Church of Elleh: Smithing Stone [1]", d: "วางอยู่ข้างโต๊ะตีเหล็ก ใกล้ Merchant Kalé" },
        { t: "r", s: "ซื้อของจาก Merchant Kalé", d: "แนะนำ: Crafting Kit, Torch, Telescope, Cookbook และ Cracked Pot" },
        { t: "i", s: "Gatefront Ruins: Map (Limgrave, West)", d: "เสาตรงกลางค่าย ทางใต้ของ Site of Grace Gatefront" },
        { t: "i", s: "Gatefront Ruins: Ash of War: Storm Stomp + Whetstone Knife", d: "หีบในห้องใต้ดินกลางค่าย" },
        { t: "i", s: "Gatefront Ruins: Lordsworn's Greatsword", d: "หีบท้ายรถม้า (Hearse) ข้าง Site of Grace มีทหาร Godrick เฝ้า" },
        { t: "i", s: "Gatefront Ruins: Flail", d: "หีบในรถม้าคันที่สองที่อยู่ใกล้กัน" },
        { t: "i", s: "Gatefront Ruins: Partisan / ชุด Godrick Knight (สุ่มดรอป)", d: "จาก Godrick Knight ที่ลาดตระเวนกลางค่าย" },
        { t: "i", s: "Spectral Steed Whistle (ม้า Torrent)", d: "Melina มอบให้หลังพัก Site of Grace ครบ 3 จุด" },
        { t: "i", s: "Spirit Calling Bell + Lone Wolf Ashes", d: "กลับไป Church of Elleh ตอนกลางคืน (หลังได้ Torrent) คุยกับ Renna" },
        { t: "b", s: "Tree Sentinel → Golden Halberd (3,200 รูน)", d: "ไม่บังคับ แนะนำกลับมาตอนแข็งแรงขึ้น" }
      ]
    },
    {
      id: "l02", title: "ลิมเกรฟ 2: ฝั่งตะวันตก, Agheel Lake และดันเจี้ยน", lv: "10–25", part: "base",
      steps: [
        { t: "r", s: "Groveside Cave", d: "ทางเหนือของ Church of Elleh ตะวันตกเฉียงใต้ของ Gatefront Ruins" },
        { t: "i", s: "Groveside Cave: Cracked Pot", d: "ศพข้างกองไฟในถ้ำ" },
        { t: "b", s: "Beastman of Farum Azula → Flamedrake Talisman", d: "ประตูหมอกทองด้านตะวันออกของถ้ำ" },
        { t: "r", s: "Stormfoot Catacombs", d: "ทางตะวันตกและเหนือของ Church of Elleh ดึงคันโยกข้างรูปปั้นยมทูตเพื่อเปิดประตูด้านใน" },
        { t: "i", s: "Stormfoot Catacombs: Prattling Pate \"Hello\"", d: "ศพหลังเครื่องพ่นไฟอันแรก" },
        { t: "i", s: "Stormfoot Catacombs: Wandering Noble Ashes", d: "ศพพิงโลงหิน ในห้องทางตันชั้นสอง (ขึ้นบันได)" },
        { t: "b", s: "Erdtree Burial Watchdog → Noble Sorcerer Ashes", d: "บอสของ Stormfoot Catacombs" },
        { t: "q", s: "Boc the Seamster ปลอมตัวเป็นพุ่มไม้", d: "ทางตะวันออกของ Site of Grace Agheel Lake North — ตีพุ่มไม้ให้เขาปรากฏ" },
        { t: "r", s: "Coastal Cave (ต้องมี Torch)", d: "หาดฝั่งตะวันตก ส่วนใต้ — เป็นทางไป Church of Dragon Communion" },
        { t: "b", s: "Demi-Human Chief ×2 → Sewing Needle + Tailoring Tools", d: "มอบ Sewing Needle ให้ Boc เพื่อปรับแต่งชุด" },
        { t: "i", s: "Nomadic Merchant (West): Armorer's Cookbook [2]", d: "ทางตะวันออกเฉียงใต้ของ Coastal Cave" },
        { t: "i", s: "Church of Dragon Communion: Smithing Stone [2]", d: "ศพมุมตะวันออกเฉียงใต้ของเกาะ" },
        { t: "i", s: "Church of Dragon Communion: Somber Smithing Stone [1]", d: "Teardrop Scarab บนหน้าผาด้านตะวันตกเฉียงใต้" },
        { t: "b", s: "Flying Dragon Agheel → Dragon Heart", d: "Agheel Lake / Dragon-Burnt Ruins — ขี่ม้าสู้ง่ายกว่า" },
        { t: "i", s: "แลก Dragon Heart เป็นเวทมังกร", d: "แท่นบูชาใน Church of Dragon Communion: Dragonfire, Dragonclaw, Dragonmaw" },
        { t: "i", s: "Dragon-Burnt Ruins: Stonesword Key", d: "ศพข้างซุ้มโค้งหลัก ในห้องที่มี Giant Rat" },
        { t: "i", s: "Dragon-Burnt Ruins: Twinblade", d: "หีบในห้องใต้ดินที่ซ่อนอยู่ ทางเข้าถูกผนังกั้นด้านใต้/ตะวันออก (อาจต้องกระโดดสองจังหวะ)" },
        { t: "w", s: "หีบในห้องใต้ดิน Dragon-Burnt Ruins เป็นกับดักวาร์ป", d: "ส่งไป Sellia Crystal Tunnel ในเคลิด (ศัตรูแรงมาก)" },
        { t: "q", s: "พบ Bloody Finger Hunter Yura", d: "ใต้สะพานใกล้ Seaside Ruins ทางใต้ของลิมเกรฟ — เตือนเรื่องมังกรที่ Agheel Lake" },
        { t: "b", s: "Night's Cavalry → Ash of War: Repeating Thrust", d: "สะพานข้ามแม่น้ำ ตะวันออกเฉียงใต้ของ Agheel Lake North — กลางคืนเท่านั้น" },
        { t: "r", s: "Limgrave Tunnels (ต้องมี Torch)", d: "ทางเหนือของ Agheel Lake ใต้ Site of Grace Agheel Lake North" },
        { t: "i", s: "Limgrave Tunnels: Smithing Stone [1] ×9", d: "ตามคนงานเหมืองที่ขุดผนัง ศพบนทางเดิน หลังกระท่อม และทางตันขวาของประตูบอส" },
        { t: "i", s: "Limgrave Tunnels: Somber Smithing Stone [1]", d: "แท่นใต้ศพ — กระโดดลงจากด้านซ้าย (ใต้) ของลิฟต์" },
        { t: "b", s: "Stonedigger Troll → Roar Medallion", d: "บอสของ Limgrave Tunnels" },
        { t: "q", s: "Waypoint Ruins: Mad Pumpkin Head → พบ Sorceress Sellen", d: "ห้องใต้ดินกลางซากปรักหักพัง ตะวันออกของ Agheel Lake (ขี่ม้ากระโดดเข้า)" },
        { t: "b", s: "Bloody Finger Nerijus (ผู้บุกรุก) → Reduvia", d: "บุกเข้ามาใกล้ทางเข้า Murkwater Cave" },
        { t: "r", s: "Murkwater Cave", d: "กึ่งกลางแม่น้ำ Murkwater" },
        { t: "i", s: "Murkwater Cave: Cloth Garb + Cloth Trousers", d: "หีบในห้องของ Patches" },
        { t: "w", s: "หีบอีกใบในห้องเดียวกันเป็นกับดักวาร์ปไป Mistwood", d: "ใกล้จุดวาร์ปมี Nomadic Warrior's Cookbook [4]" },
        { t: "b", s: "Patches — ให้อภัยเมื่อเขาขอยอมแพ้", d: "เขาจะเปิดร้านขาย Stonesword Key (ถ้าฆ่า: Patches' Bell Bearing, Spear +7, ชุด Leather)" },
        { t: "r", s: "Murkwater Catacombs", d: "ตามลำน้ำไปทางตะวันออกเฉียงเหนือจาก Agheel Lake" },
        { t: "b", s: "Grave Warden Duelist → Banished Knight Engvall Ashes", d: "บอสของ Murkwater Catacombs" }
      ]
    },
    {
      id: "l03", title: "ลิมเกรฟ 3: Mistwood และฝั่งตะวันออก", lv: "15–25", part: "base",
      steps: [
        { t: "i", s: "Map (Limgrave, East)", d: "ตะวันออกเฉียงเหนือของ Mistwood Ruins หน้าเสาที่มีจารึกโบราณ" },
        { t: "q", s: "ได้ยินเสียงหอนของ Blaidd ที่ Mistwood Ruins", d: "เล่าให้ Merchant Kalé ฟังเพื่อรับท่าทาง แล้วใช้ท่านั้นกับ Blaidd — อย่าใส่ชุดหมาป่า เขาจะเป็นศัตรู" },
        { t: "i", s: "Mistwood Ruins: Axe Talisman + Smithing Stone [2]", d: "ภายในบริเวณซากปรักหักพัง" },
        { t: "r", s: "Siofra River Well", d: "ใน Mistwood — ทางลงโลกใต้ดิน (กลับมาทีหลังได้)" },
        { t: "i", s: "Third Church of Marika: Flask of Wondrous Physick + Crimson Crystal Tear", d: "บนพื้นหน้ารูปปั้นในโบสถ์" },
        { t: "i", s: "Third Church of Marika: Sacred Tear", d: "ที่รูปปั้นหลัก — Sacred Tear เพียงอันเดียวในลิมเกรฟ" },
        { t: "w", s: "Sending Gate ในพุ่มไม้ใกล้หน้าผาข้างโบสถ์", d: "วาร์ปไป Bestial Sanctum (เคลิด) พบ Gurranq" },
        { t: "q", s: "Kenneth Haight ร้องขอความช่วยเหลือ", d: "บนซากระหว่าง Mistwood Outskirts กับ Third Church of Marika — ขอให้ยึด Fort Haight คืน" },
        { t: "i", s: "Golden Seed", d: "หน้าทางเข้า Fort Haight" },
        { t: "b", s: "Fort Haight: Godrick Knight บนกำแพงป้อม → Ash of War: Bloody Slash", d: "ภารกิจของ Kenneth — สุ่มดรอปชุด Godrick Knight ด้วย (ป้อมนี้ไม่มีบอสใหญ่)" },
        { t: "i", s: "Fort Haight: Dectus Medallion (Left)", d: "หีบบนยอดป้อม" },
        { t: "i", s: "Fort Haight: Nomadic Warrior's Cookbook [6], Chainlink Flail, Pumpkin Helm", d: "ภายในป้อม" },
        { t: "i", s: "Erdsteel Dagger", d: "รางวัลจาก Kenneth Haight หลังเคลียร์ป้อมแล้วกลับไปคุย" },
        { t: "w", s: "อย่าฆ่า Kenneth Haight", d: "ได้ Golden Seed แต่เควสของเขาจะจบทันที" },
        { t: "i", s: "Nomadic Merchant (East)", d: "ข้างถนนระหว่าง Mistwood Ruins กับ Fort Haight" },
        { t: "q", s: "Summonwater Village: พบ D, Hunter of the Dead", d: "ชานหมู่บ้านด้านตะวันตก กำลังไว้อาลัยศพ" },
        { t: "b", s: "Tibia Mariner", d: "บริเวณน้ำท่วมในหมู่บ้าน — ได้ไอเทมที่ D สนใจ (เควสต่อที่ Roundtable Hold)" },
        { t: "i", s: "Green Turtle Talisman", d: "ห้องใต้ดินชานหมู่บ้านด้านตะวันออกเฉียงใต้ หลังรูปปั้น Imp (ใช้ Stonesword Key 1 อัน)" },
        { t: "b", s: "Forlorn Hound Evergaol: Bloodhound Knight Darriwil → Bloodhound's Fang", d: "ทางใต้สุดของลิมเกรฟ — เรียก Blaidd ช่วยได้หลังคุยกับเขาที่ Mistwood" }
      ]
    },
    {
      id: "l04", title: "ลิมเกรฟ 4: Stormhill และ Fringefolk Hero's Grave", lv: "20–35", part: "base",
      steps: [
        { t: "i", s: "Golden Seed", d: "บนทางจาก Stormgate ไป Stormhill Shack" },
        { t: "i", s: "Stormhill Shack: Stonesword Key", d: "ข้าง Site of Grace" },
        { t: "q", s: "Roderika → Spirit Jellyfish Ashes + ท่าทาง Sitting Sideways", d: "คุยกับเธอใน Stormhill Shack 2 ครั้ง" },
        { t: "i", s: "Golden Seed (หลัง Roderika ย้ายไป Roundtable Hold)", d: "ตรงที่เธอเคยนั่ง — เธอย้ายเมื่อพักที่ Liurnia หรือมอบ Chrysalids' Memento" },
        { t: "r", s: "Warmaster's Shack: Knight Bernahl ขาย Ash of War 10 แบบ (กลางวัน)", d: "Kick, Endure, War Cry, Quickstep, Parry, Storm Blade, Spinning Slash, Impaling Thrust, Stamp (Upward Cut), No Skill" },
        { t: "b", s: "Bell Bearing Hunter → Bone Peddler's Bell Bearing", d: "กลางคืนเท่านั้น: ผ่านเวลาเป็นกลางคืน พักอีกครั้งโดยไม่ผ่านเวลา แล้วเข้ากระท่อม" },
        { t: "b", s: "Deathbird → Blue-Feathered Branchsword", d: "ตะวันออกของ Warmaster's Shack ลงหน้าผาไปทางใต้ — กลางคืนเท่านั้น" },
        { t: "b", s: "Stormhill Evergaol: Crucible Knight → Aspects of the Crucible: Tail", d: "ฝั่งตะวันตกของ Stormhill (บอสยาก กลับมาทีหลังได้)" },
        { t: "q", s: "Iron Fist Alexander ติดอยู่ในพื้นดิน", d: "Stormhill ตอนเหนือ ตะวันตกของแม่น้ำ (แถว Saintsbridge เหนือ Agheel Lake North) — เลือก Help him out แล้วตีจากด้านหลัง ได้ Exalted Flesh" },
        { t: "r", s: "Deathtouched Catacombs", d: "ขี่ไปทางตะวันตกจาก Saintsbridge" },
        { t: "i", s: "Deathtouched Catacombs: Uchigatana", d: "ศพแขวนที่ปลายแท่นสูงที่มีโครงกระดูกยิงธนู" },
        { t: "b", s: "Black Knife Assassin → Assassin's Crimson Dagger + Deathroot", d: "Deathroot อยู่ในหีบหลังบอส — มอบให้ Gurranq" },
        { t: "r", s: "Highroad Cave (ต้องมี Torch)", d: "จาก Saintsbridge กระโดดลมขึ้นด้านใต้สะพาน ตามแม่น้ำขึ้นเหนือ ปากถ้ำมืดอยู่ฝั่งตะวันตกของหน้าผา" },
        { t: "i", s: "Highroad Cave: Shamshir", d: "บนแท่นที่มีเสาล้ม หลังจัดการค้างคาว" },
        { t: "i", s: "Highroad Cave: Furlcalling Finger Remedy, Smithing Stone [1] ×3, Smithing Stone [2]", d: "ตามทางลงในอุโมงค์ และถ้ำเหนือน้ำตก (มี Land Octopus)" },
        { t: "b", s: "Guardian Golem → Blue Dancer Charm", d: "บอสของ Highroad Cave" },
        { t: "b", s: "Margit, the Fell Omen → Talisman Pouch (12,000 รูน)", d: "เดินขึ้นเหนือจาก Stormhill Shack เลี้ยวซ้ายที่ทางแยก ขึ้นเนินไป Site of Grace Castleward Tunnel" },
        { t: "r", s: "Fringefolk Hero's Grave", d: "ประตูหมอกใน Stranded Graveyard — ใช้ Stonesword Key 2 อัน" },
        { t: "i", s: "Fringefolk: Stonesword Key", d: "ศพบนแท่นเหนือรางรถม้า (Chariot)" },
        { t: "i", s: "Fringefolk: Erdtree Greatbow", d: "ทำลายรถม้าโดยยิงธนู/หน้าไม้ใส่หม้อที่แขวนอยู่" },
        { t: "i", s: "Fringefolk: Dragon Communion Seal", d: "จากทหารผีที่คุกเข่าข้างรูปปั้นบนยอดทางลาด (เส้นทางขวา/ตะวันตก)" },
        { t: "i", s: "Fringefolk: Erdtree's Favor", d: "บนแท่นในห้องรูปปั้นที่จุดเทียน เลยสะพานไป — ระวัง Grafted Scion ตกจากเพดาน" },
        { t: "b", s: "Ulcerated Tree Spirit → Banished Knight Oleg Ashes + Golden Seed", d: "บอสของ Fringefolk Hero's Grave" }
      ]
    }
  ]
});
