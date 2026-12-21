/* Walkthrough โลกใต้ดิน + Moonlight Altar + Mohgwyn Palace (อ้างอิง Fextralife wiki, ธ.ค. 2026)
   ไม่รวมวัตถุดิบคราฟต์และ Golden Rune */
window.ER_DATA = Object.assign(window.ER_DATA || {}, {
  walkUnderground: [
    {
      id: "u01", title: "ใต้ดิน 1: Siofra River", lv: "50–65", part: "base",
      steps: [
        { t: "r", s: "ลงลิฟต์ Siofra River Well (Mistwood) หรือ Deep Siofra Well (เคลิด)", d: "แนะนำเลเวล 50–60 อาวุธ +8" },
        { t: "i", s: "Map (Siofra River) + Horn Bow", d: "ล่างสุดของบันได Hallowhorn Grounds / โครงใต้บันไดนั้น" },
        { t: "i", s: "Clarifying Horn Charm", d: "บันไดทางตะวันออกของ Site of Grace Below the Well" },
        { t: "i", s: "Inverted Hawk Heater Shield + Armorer's Cookbook [6]", d: "หน้าผาตะวันตกเฉียงใต้ / ศพตะวันตกของ Site of Grace Siofra River Bank" },
        { t: "i", s: "Golden Seed", d: "เหนือและเยื้องตะวันตกของ Site of Grace Worshippers' Woods ข้ามสะพาน" },
        { t: "i", s: "Ash of War: Square Off + Great Oracular Bubble", d: "Teardrop Scarab บนหน้าผาใกล้ Worshippers' Woods / Teardrop Scarab ในซากทางใต้ของ Dragonkin Soldier" },
        { t: "b", s: "Dragonkin Soldier → Dragon Halberd", d: "จาก Worshippers' Woods ลงใต้ไปเสาล้ม ใช้ Waygate Siofra River East ไปที่ราบน้ำตื้นตะวันตกเฉียงเหนือ" },
        { t: "i", s: "Marika's Scarseal", d: "ใต้น้ำตกข้าง Dragonkin Soldier" },
        { t: "i", s: "Stonesword Key ×2", d: "เส้นทางปีนป่ายเลยหน้าผาที่ Blaidd ยืน / ทางแยกบนซากกำแพงทางเหนือ" },
        { t: "r", s: "Nomadic Merchant", d: "เล่นดนตรีข้างกองไฟในซากกลาง — ขาย Stonesword Key และ Larval Tear (1 อัน)" },
        { t: "q", s: "Blaidd ยืนที่ขอบหน้าผาใกล้ Hallowhorn Grounds", d: "เฉพาะเมื่อเริ่มเควส Blaidd/Ranni แล้ว — บอกเรื่อง Radahn จะเริ่มเทศกาล" },
        { t: "r", s: "จุดไฟบนเสาหิน (Obelisk) 8 ต้นรอบ Siofra River", d: "รวมเสาที่ Siofra River Bank, Worshippers' Woods และ Below the Well" },
        { t: "b", s: "Ancestor Spirit → Ancestral Follower Ashes", d: "แตะซากกวางเรืองแสงด้านหลัง Hallowhorn Grounds แล้วเดินผ่านหมอก" },
        { t: "i", s: "Mottled Necklace", d: "ซากที่เข้าไม่ได้จากข้างล่าง — ใช้ Waygate ที่ The Four Belfries (Imbued Sword Key)" }
      ]
    },
    {
      id: "u02", title: "ใต้ดิน 2: Nokron, Night's Sacred Ground และ Siofra Aqueduct", lv: "60–80", part: "base",
      steps: [
        { t: "r", s: "Nokron, Eternal City (หลังล้ม Radahn)", d: "กระโดดลงหลุม Starfall Crater ตรงจุดที่กำหนด ทางใต้ของ Mistwood ตะวันตกของ Fort Haight (กระโดดมั่วอาจตาย)" },
        { t: "i", s: "Larval Tear ×2", d: "ศพในอาคารหินตะวันออกเฉียงใต้ของ Site of Grace Nokron / ศพกลางศาลา (Silver Tear ตกจากเพดาน)" },
        { t: "b", s: "Mimic Tear → Silver Tear Mask + Larval Tear ×2", d: "หลังหมอกในซากวิหาร — ก๊อปอุปกรณ์ของเรา ฆ่าแล้วไม่เกิดใหม่" },
        { t: "i", s: "Clarifying Horn Charm +1 + Mottled Necklace +1", d: "ห้องตะวันออกเฉียงเหนือหลังลงหน้าผาใกล้ Mimic Tear / บนหลังคาโครงพังที่ Hallowhorn ของ Nokron" },
        { t: "i", s: "Ancestral Infant's Head + Ash of War: Enchanted Shot", d: "หีบปลายซากจมน้ำใกล้ Fifth Pillar / Teardrop Scarab ใกล้ Fifth Pillar" },
        { t: "r", s: "Night's Sacred Ground", d: "กระโดดลงซากจาก Site of Grace Ancestral Woods" },
        { t: "w", s: "Silver Tear ที่ฐานบันไดจะกลายเป็น Troll ถ้าไม่ฆ่าก่อน", d: "กระโดดออกเฉพาะหน้าต่างแรก อีกสองบานตกตาย" },
        { t: "i", s: "Fingerslayer Blade", d: "หีบบนยอดบันไดใต้โครงกระดูกยักษ์ — ของเควส Ranni" },
        { t: "i", s: "Mimic Tear Ashes", d: "หีบในห้องหลังประตูรูปปั้น Imp (Stonesword Key 1)" },
        { t: "i", s: "Black Whetblade + Nox Flowing Hammer + Celestial Dew", d: "ศพหน้าแท่นบูชาในวิหาร / ศพผ่านหน้าต่างที่เปิดอยู่ / ศพบนหลังคา" },
        { t: "r", s: "จุดไฟแท่นบูชา 6 จุดใน Nokron", d: "เพื่อเปิดบอส Regal Ancestor Spirit" },
        { t: "b", s: "Regal Ancestor Spirit → Remembrance of the Regal Ancestor", d: "แตะซากกวางเรืองแสงด้านหลัง Hallowhorn Grounds ตะวันออกเฉียงเหนือของ Ancestral Woods" },
        { t: "r", s: "Siofra Aqueduct", d: "จาก Mimic Tear ข้ามสะพานยาว ลงช่องพังซ้าย ไปทางหน้าผาซ้ายของ Hallowhorn (แมงกะพรุน 4 ตัว) ลงขอบหน้าผาเข้าอุโมงค์เหนือ" },
        { t: "i", s: "Crucible Hornshield, Missionary's Cookbook [5], Order Healing", d: "Lesser Crucible Knight ตัวแรก / ปลายทางเดินที่อัศวินลาดตระเวน / แท่นแตกกิ่งบนผนังด้านนอก" },
        { t: "q", s: "D's Twin Brother → ท่าทาง Inner Order", d: "นั่งบน Aqueduct (เควส Fia ช่วงหลัง)" },
        { t: "b", s: "Valiant Gargoyle ×2 → Gargoyle's Greatsword + Gargoyle's Twinblade", d: "ถ้ำล่างสุดใต้น้ำตก — หลังชนะมีโลงศพล่องไป Deeproot Depths" }
      ]
    },
    {
      id: "u03", title: "ใต้ดิน 3: Ainsel River, Uhl Palace และ Nokstella", lv: "50–80", part: "base",
      steps: [
        { t: "r", s: "Ainsel River (ใต้)", d: "ลิฟต์ Ainsel River Well — จาก Study Hall Entrance ตามถนนเหนือ (Golem เฝ้าลิฟต์)" },
        { t: "i", s: "Map (Ainsel River)", d: "ศพข้างเสา ทางขวาของ Hermit Merchant" },
        { t: "r", s: "Hermit Merchant (Uhl Palace Ruins)", d: "ข้างกองไฟในซากตะวันตกเฉียงใต้ — ขาย Prisoner Set, Gravity Stone Fan, Lost Ashes of War, Celestial Dew, Cookbook [16] + Perfumer's Cookbook [4]" },
        { t: "i", s: "Immunizing Horn Charm", d: "เส้นทางใต้ เลยมดยักษ์ใกล้หินรังมด" },
        { t: "b", s: "Dragonkin Soldier of Nokstella → Frozen Lightning Spear", d: "ปลายอุโมงค์เลยมดยักษ์ เลี้ยวขวา — Great Ghost Glovewort ในหีบบนหอหลังบอส" },
        { t: "i", s: "Uhl Palace Ruins: Wing of Astel, Celestial Dew, Stonesword Key", d: "ฝั่งใต้ / ศพบนแท่นฝั่งใต้ / ฝั่งเหนือข้าง Giant Miranda Sprout" },
        { t: "r", s: "Ainsel River Main", d: "Waygate บนยอด Renna's Rise (ต้องมอบ Fingerslayer Blade ให้ Ranni ก่อน) หรือโลงศพจาก Deeproot Depths" },
        { t: "q", s: "Miniature Ranni", d: "ในโลงหลังเลย Waygate — พักที่ Site of Grace Ainsel River Main แล้วคุยกับตุ๊กตา 3 ครั้ง" },
        { t: "i", s: "Ainsel River Main: Clayman Ashes, Stonesword Key, Wing of Astel, Somber [6] + [7]", d: "มุมขวาของน้ำตกหลังดอก Miranda / ศพข้างดอก Miranda ยักษ์ / หีบบนซากเลย Starcaller / ขอบหลังหีบ / ดรอปจาก Malformed Star" },
        { t: "r", s: "Nokstella, Eternal City", d: "พักที่ Nokstella Waterfall Basin แล้วคุยกับ Ranni (ตุ๊กตา)" },
        { t: "i", s: "Nokstella: Moon of Nokstella", d: "หีบในอาคารที่มี Silver Tear แปลงร่างและ Nox Swordstress" },
        { t: "i", s: "Nokstella: Ant's Skull Plate, Archer Ashes, Fan Daggers", d: "หีบห้องขวาหลังบันไดหลัก (Nox Swordstress เฝ้า) / ศพหลังอาคารบนยอดบันได / ศพข้างราวขวาของบันไดหลัก" },
        { t: "i", s: "Nokstella: Ghost-Glovewort Picker's Bell Bearing [2], Great Ghost Glovewort, Somber [7]", d: "หีบในอาคารที่มี Silver Tear / หีบอาคารเลยสะพาน (ห้อง Silver Sphere) / ห้องหลังหน้าต่าง" },
        { t: "i", s: "Nokstella: Nightmaiden & Swordstress Puppets", d: "หีบในหมอก (Stonesword Key) มี Nox Monk 2 ตัวเฝ้า" },
        { t: "i", s: "Nokstella: Golden Seed + Larval Tear", d: "ล่างสุดของลิฟต์ข้างต้นไม้ลวงตา / ดรอปจาก Silver Sphere" },
        { t: "w", s: "Silver Tear ระเบิดเมื่อตายและระเบิดต่อกันได้", d: "" },
        { t: "b", s: "Baleful Shadow → Discarded Palace Key", d: "อุโมงค์ซ้ายของลิฟต์เลย Ghost Glovewort (มี Basilisk 3 ตัวใกล้ ๆ)" },
        { t: "i", s: "ใช้ Discarded Palace Key เปิดหีบข้าง Rennala → Dark Moon Ring", d: "Raya Lucaria Grand Library — ของเควส Ranni" }
      ]
    },
    {
      id: "u04", title: "ใต้ดิน 4: Lake of Rot, Astel และ Moonlight Altar", lv: "80–110", part: "base",
      steps: [
        { t: "w", s: "Lake of Rot: ยืนในน้ำติด Scarlet Rot", d: "พก Preserving Boluses — มี Site of Grace แค่ 2 จุด, Basilisk ซุ่มในน้ำ (Beast-Repellent Torch ช่วยได้)" },
        { t: "r", s: "เข้า Lake of Rot", d: "จาก Nokstella Waterfall Basin ไปตะวันตกเฉียงใต้ ลงลิฟต์สู่ทะเลสาบเหนือ" },
        { t: "i", s: "Map (Lake of Rot) + Immunizing Horn Charm +1", d: "ศพริมน้ำข้าง Site of Grace Shoreside / Ancestral Follower ลุยน้ำตะวันออกเฉียงใต้" },
        { t: "b", s: "Alabaster Lord → Alabaster Lord's Sword + Somber [9]", d: "บนเสาต้นที่สี่ (กดปุ่มยกเสา) — Somber [6] จาก Teardrop Scarab ตีนทางลาด" },
        { t: "b", s: "Dragonkin Soldier → Dragonscale Blade", d: "ใต้-ตะวันออกเฉียงใต้ของ Shoreside — กดสวิตช์ฝั่งตะวันออกก่อนเพื่อยกแท่น" },
        { t: "i", s: "Nomadic Warrior's Cookbook [22] + Mushroom Crown", d: "หีบในซากใหญ่ตะวันตกเฉียงใต้ / ศพแขวนเสาในซากตะวันออกเฉียงใต้" },
        { t: "r", s: "Grand Cloister", d: "บันไดข้างน้ำตกทางใต้ของทะเลสาบ" },
        { t: "i", s: "Grand Cloister: Scorpion's Stinger + Golden Seed", d: "ในวิหารฝั่งตะวันตก (ฆ่ากุ้งเน่าข้างนอกก่อน) / Putrid Tree Spirit ซุ่มที่น้ำตกเหนือ" },
        { t: "b", s: "Astel, Naturalborn of the Void → Remembrance of the Naturalborn", d: "จาก Grand Cloister ลงขอบหักไปตะวันตก ข้ามแม่น้ำเน่า ขึ้นโลงศพไปหน้าหมอก" },
        { t: "w", s: "ต้องมี Dark Moon Ring เพื่อผ่านทางกลับขึ้น Deep Ainsel Well สู่ Moonlight Altar", d: "" },
        { t: "b", s: "Ringleader's Evergaol: Alecto → Black Knife Tiche", d: "ปลายตะวันตกเฉียงเหนือของที่ราบ Moonlight Altar — ห้ามเรียก Spirit Ash" },
        { t: "i", s: "Lunar Estate Ruins: Smithing Stone [8] ×3", d: "ห้องใต้ดินตะวันออกหลังกำแพงลวงตา (กลิ้งบนรอยสี่เหลี่ยมที่พื้น)" },
        { t: "i", s: "Lunar Estate Ruins: Cerulean Amber Medallion +2", d: "ห้องใต้ดินใต้พื้นลวงตา ข้างรูปปั้น Imp (Stonesword Key) ทางใต้ของ Cathedral" },
        { t: "b", s: "Glintstone Dragon Adula → Adula's Moonblade + Dragon Heart ×3", d: "เดินวนหน้า Cathedral of Manus Celes" },
        { t: "q", s: "Cathedral of Manus Celes: สวม Dark Moon Ring ให้ Ranni → Dark Moon Greatsword", d: "ถ้ำในซากทางใต้ของ Cathedral ตามทางไปถึงร่างของเธอ — ปลดล็อกฉากจบ Age of the Stars" }
      ]
    },
    {
      id: "u05", title: "ใต้ดิน 5: Deeproot Depths", lv: "90–110", part: "base",
      steps: [
        { t: "r", s: "เข้า Deeproot Depths", d: "นอนในโลงหลังล้ม Valiant Gargoyle หรือทางลับหลังหีบหลัง Mohg, the Omen ใน Subterranean Shunning-Grounds" },
        { t: "i", s: "Map (Deeproot Depths)", d: "ศพในศาลา" },
        { t: "i", s: "Ash of War: Golden Land + Elden Stars", d: "Teardrop Scarab ใกล้จุดเริ่ม / ปลายถ้ำมดยักษ์ ข้ามรากไม้ไปตะวันตก" },
        { t: "b", s: "Erdtree Avatar → Staff of the Avatar", d: "ตะวันตกของ Site of Grace Great Waterfall Crest" },
        { t: "i", s: "Prince of Death's Cyst + Fan Daggers", d: "Runebear ในถ้ำหลังน้ำตก ตะวันออกของศาลา / ศพในถ้ำ Runebear ใต้ Walking Mausoleum" },
        { t: "i", s: "Prince of Death's Staff, Stonesword Key, Mausoleum Soldier Ashes", d: "หลังคาอาคารทางใต้ของ Walking Mausoleum / Spiritspring ขึ้นอาคารทางเหนือ / ตะวันออกเลย Mausoleum พิงตอไม้หิน" },
        { t: "i", s: "Ash of War: Vacuum Slice", d: "ห้องในซากใหญ่ มีศัตรูเฝ้า" },
        { t: "b", s: "Crucible Knight Siluria → Siluria's Tree", d: "จาก The Nameless Eternal City ไปตะวันตกเฉียงเหนือ ใช้ Spiritspring Deeproot Depths West — Crucible Tree Set ในหีบที่โคนต้นไม้บนขอบสูง" },
        { t: "b", s: "Fia's Champions (3 ระลอก)", d: "เปิด Site of Grace Prince of Death's Throne — Fia อยู่ในห้องนั้น" },
        { t: "q", s: "มอบ Cursemark of Death ให้ Fia คุย 3 ครั้ง โหลดพื้นที่ใหม่ แล้วเลือก Enter the Deathbed Dream", d: "Cursemark of Death ได้จาก Divine Tower of Liurnia" },
        { t: "b", s: "Lichdragon Fortissax → Remembrance of the Lichdragon", d: "ต้านสายฟ้าและศักดิ์สิทธิ์ — ใช้ดาเมจแทง (Pierce) — จบเควส Fia ได้ฉากจบ Age of Despair" },
        { t: "w", s: "ถ้า Fia ตายก่อนจบเควส จะพลาด Fortissax", d: "" }
      ]
    },
    {
      id: "u06", title: "Mohgwyn Palace และ Mohg, Lord of Blood", lv: "110–130", part: "base",
      steps: [
        { t: "r", s: "ทางที่ 1: Pureblood Knight's Medal จาก White Mask Varré", d: "จบเควส Varré (บุก 3 ครั้ง + คุยจนหมด)" },
        { t: "r", s: "ทางที่ 2: Waygate ใน Consecrated Snowfield", d: "ตะวันตกที่เป็นน้ำแข็ง ตะวันตกเฉียงเหนือของ Yelough Anix Ruins — ต้องฆ่า Sanguine Noble ที่บุกก่อน Waygate จึงทำงาน" },
        { t: "i", s: "Map (Mohgwyn Palace)", d: "ศพบนบันไดเลย Albinauric ที่เรียกโครงกระดูก" },
        { t: "i", s: "Ash of War: Blood Tax + Somber [9]", d: "Teardrop Scarab ในถ้ำแรกผนังตะวันออก (ทางเข้าใต้) / ถ้ำเดียวกัน" },
        { t: "i", s: "Swarm of Flies", d: "ถ้ำที่สอง มี Albinauric เฝ้า" },
        { t: "i", s: "Haligdrake Talisman +2 + Nomadic Warrior's Cookbook [24]", d: "หลุมศพริมหน้าผาฝั่งตะวันตกเฉียงใต้ของทะเลสาบ / ตะวันออกเฉียงใต้ของทะเลสาบ" },
        { t: "i", s: "Golden Seed ×2", d: "เกาะกลางทะเลสาบเลือดทางใต้ / ศพบนหินหลัง Sanguine Noble ใกล้ Dynasty Mausoleum Midpoint (เก็บทั้งสองก่อนโหลดใหม่)" },
        { t: "r", s: "Imprisoned Merchant", d: "ทางแยกถ้ำแรกสายใต้ / ใน Mausoleum ชิดซ้าย — ขาย Stonesword Key (5 อัน)" },
        { t: "i", s: "Dynasty Mausoleum: Stonesword Key, Smithing Stone [7], Numen's Rune", d: "ก้อนหินในโซน Putrid Corpse ยกมือ / ศพข้างแผ่นหินเอียงริมผา / ศพแขวนขอบลานโล่ง" },
        { t: "i", s: "Somber Ancient Dragon Smithing Stone", d: "หน้ารูปปั้นใกล้ Midpoint และหีบที่ฐานรูปปั้นใหญ่ (Albinauric + Sanguine Noble เฝ้า)" },
        { t: "q", s: "บุก White Mask Varré (สัญลักษณ์แดงในอุโมงค์ก่อน Midpoint)", d: "ทำก่อนสู้ Mohg" },
        { t: "b", s: "Mohg, Lord of Blood → Mohg's Great Rune + Remembrance of the Blood Lord", d: "ผสม Purifying Crystal Tear ในขวด Physick — ใช้ Mohg's Shackle (จาก Subterranean Shunning-Grounds) หยุดเขาชั่วคราว" },
        { t: "w", s: "ต้องล้ม Mohg และ Radahn ก่อนเข้า Shadow of the Erdtree", d: "แตะแขนที่รังไหมหลังห้องบอสเพื่อเข้า DLC" }
      ]
    }
  ]
});
