/* ข้อมูลทั้งหมดของไซต์ — แยกจากโค้ดแสดงผลเพื่อแก้ไขง่าย */
window.ER_DATA = {
  overview: {
    facts: [
      { label: "วางจำหน่าย", value: "25 กุมภาพันธ์ 2022" },
      { label: "ผู้พัฒนา", value: "FromSoftware" },
      { label: "ผู้จัดจำหน่าย", value: "Bandai Namco Entertainment" },
      { label: "ผู้กำกับ", value: "ฮิเดทากะ มิยาซากิ" },
      { label: "ร่วมสร้างโลก", value: "จอร์จ อาร์. อาร์. มาร์ติน" },
      { label: "แนวเกม", value: "Action RPG โลกเปิด" },
      { label: "ภาคเสริม", value: "Shadow of the Erdtree (21 มิ.ย. 2024)" },
      { label: "ภาษาไทย", value: "มีซับไทยและเมนูไทยบน PS5" }
    ],
    story:
      "ดินแดนระหว่างกลาง (The Lands Between) ปกครองโดยราชินีมาริกาผู้เป็นนิรันดร์ จนวันที่ Elden Ring แหลกสลาย " +
      "ชิ้นส่วนของมัน (Great Runes) ตกไปอยู่กับลูกหลานกึ่งเทพ ซึ่งต่างคลั่งอำนาจและก่อสงครามที่เรียกว่า The Shattering " +
      "ผู้เล่นรับบทเป็น Tarnished ผู้ถูกเนรเทศที่ได้รับการเรียกกลับมา เพื่อรวบรวม Great Runes และขึ้นเป็น Elden Lord"
  },

  ps5: [
    { icon: "◈", title: "โหมดภาพ 2 แบบ", text: "เลือกได้ในเมนู System › Graphics: «เน้นเฟรมเรต» (เป้าหมาย 60fps, ความละเอียดยืดหยุ่น) หรือ «เน้นคุณภาพ» (ความละเอียดสูงขึ้น เฟรมเรตต่ำกว่า)" },
    { icon: "✦", title: "Ray Tracing", text: "เพิ่มในแพตช์ 1.09 (มี.ค. 2023) เปิดได้ที่ Graphics › Ray Tracing Quality แนะนำใช้คู่กับโหมดเน้นคุณภาพ เพราะเฟรมเรตจะตกลง" },
    { icon: "◉", title: "DualSense", text: "รองรับการสั่นแบบ Haptic Feedback ให้รู้สึกถึงแรงกระแทกของอาวุธและการขี่ม้า Torrent" },
    { icon: "⟐", title: "โหลดไว", text: "SSD ของ PS5 ทำให้วาร์ปผ่าน Site of Grace เร็วกว่ารุ่น PS4 อย่างเห็นได้ชัด" },
    { icon: "⇄", title: "อัปเกรดจาก PS4", text: "ซื้อเวอร์ชัน PS4 แล้วอัปเกรดเป็น PS5 ได้ฟรี และโอนเซฟข้ามเครื่องได้" },
    { icon: "♛", title: "ถ้วยรางวัล", text: "มี 42 ถ้วย รวม Platinum ต้องเล่นจบครบ 3 ฉากจบหลัก (หรือใช้เซฟสำรองช่วย) ภาคเสริม DLC ไม่มีถ้วยเพิ่ม" },
    { icon: "☍", title: "ออนไลน์", text: "การเล่นร่วม (Co-op) และ PvP ต้องสมัคร PlayStation Plus ส่วนการอ่านข้อความและเห็นเงาผู้เล่นอื่นใช้ได้ตามการตั้งค่าเครือข่าย" }
  ],

  controls: [
    { btn: "R1", action: "โจมตีเบา (มือขวา)" },
    { btn: "R2", action: "โจมตีหนัก / กดค้างเพื่อชาร์จ" },
    { btn: "L1", action: "ป้องกัน / โจมตีมือซ้าย" },
    { btn: "L2", action: "ใช้สกิลอาวุธ (Ash of War)" },
    { btn: "○", action: "หลบกลิ้ง / กดค้างเพื่อวิ่ง" },
    { btn: "✕", action: "กระโดด" },
    { btn: "□", action: "ใช้ไอเทม" },
    { btn: "△", action: "โต้ตอบ / เก็บของ" },
    { btn: "△ + R1", action: "ถืออาวุธมือขวาสองมือ" },
    { btn: "△ + L1", action: "ถืออาวุธมือซ้ายสองมือ" },
    { btn: "R3", action: "ล็อกเป้าศัตรู" },
    { btn: "L3", action: "ย่อตัว (ลอบเร้น)" },
    { btn: "ทัชแพด", action: "เปิดแผนที่" },
    { btn: "Options", action: "เมนูหลัก" },
    { btn: "D-pad", action: "สลับอาวุธ / ไอเทม / เวทมนตร์" },
    { btn: "R2 ขณะกระโดด", action: "Jump Attack — ทำดาเมจท่าทางสูง" }
  ],

  stats: [
    { name: "Vigor", th: "พลังชีวิต", desc: "เพิ่ม HP และกันไฟ ควรอัปก่อนทุกอย่าง เป้าหมาย 40–60" },
    { name: "Mind", th: "จิตใจ", desc: "เพิ่ม FP สำหรับเวทและสกิลอาวุธ" },
    { name: "Endurance", th: "ความอึด", desc: "เพิ่ม Stamina และน้ำหนักที่แบกได้" },
    { name: "Strength", th: "พละกำลัง", desc: "ใช้กับอาวุธหนัก เช่น Greatsword, Colossal" },
    { name: "Dexterity", th: "ความคล่องแคล่ว", desc: "อาวุธเร็ว เช่น Katana, Curved Sword และลดเวลาร่ายเวท" },
    { name: "Intelligence", th: "สติปัญญา", desc: "พลังเวท Sorcery และสเกลธาตุเวท/น้ำแข็ง" },
    { name: "Faith", th: "ศรัทธา", desc: "พลัง Incantation และสเกลธาตุไฟ/สายฟ้า/ศักดิ์สิทธิ์" },
    { name: "Arcane", th: "อาคม", desc: "เพิ่มโชคดรอป และสเกลเลือด/พิษ/ธาตุคลั่ง" }
  ],

  classes: [
    { name: "Vagabond", th: "อัศวินพเนจร", lv: 9, s: [15, 10, 11, 14, 13, 9, 9, 7], note: "สายประชิดสมดุล โล่ดี เหมาะมือใหม่ที่สุด" },
    { name: "Warrior", th: "นักรบ", lv: 8, s: [11, 12, 11, 10, 16, 10, 8, 9], note: "ดาบคู่ DEX สูง เปิดเกมเร็ว" },
    { name: "Hero", th: "วีรบุรุษ", lv: 7, s: [14, 9, 12, 16, 9, 7, 8, 11], note: "ขวานหนัก STR สูง เหมาะสายถืออาวุธใหญ่" },
    { name: "Bandit", th: "โจร", lv: 5, s: [10, 11, 10, 9, 13, 9, 8, 14], note: "ARC สูง ธนูสั้น ยากสำหรับมือใหม่" },
    { name: "Astrologer", th: "นักโหราศาสตร์", lv: 6, s: [9, 15, 9, 8, 12, 16, 7, 9], note: "สายเวทตั้งแต่เริ่ม ยิงไกลปลอดภัย" },
    { name: "Prophet", th: "ผู้พยากรณ์", lv: 7, s: [10, 14, 8, 11, 10, 7, 16, 10], note: "สาย Faith มีเวทรักษาตัวเอง" },
    { name: "Samurai", th: "ซามูไร", lv: 9, s: [12, 11, 13, 12, 15, 9, 8, 8], note: "Uchigatana ทำเลือดไหล + ธนูยาว แข็งแกร่งมากช่วงต้น" },
    { name: "Prisoner", th: "นักโทษ", lv: 9, s: [11, 12, 11, 11, 14, 14, 6, 9], note: "ผสมดาบ + เวท (Spellblade)" },
    { name: "Confessor", th: "ผู้สารภาพ", lv: 10, s: [10, 13, 10, 12, 12, 9, 14, 9], note: "ดาบ + Faith ยืดหยุ่น เริ่มมีเวทฮีล" },
    { name: "Wretch", th: "ผู้ไร้ค่า", lv: 1, s: [10, 10, 10, 10, 10, 10, 10, 10], note: "ไม่มีชุดเกราะ ทุกค่า 10 สำหรับคนชอบวางแผนเอง" }
  ],

  regions: [
    { name: "Limgrave", th: "ลิมเกรฟ", lv: "1–30", area: "base", desc: "พื้นที่เริ่มต้น ทุ่งหญ้าเขียวขจี ปราสาท Stormveil คือดันเจี้ยนใหญ่แรก" },
    { name: "Weeping Peninsula", th: "คาบสมุทรร่ำไห้", lv: "15–35", area: "base", desc: "ทางใต้ของลิมเกรฟ ฝนตกตลอด มี Castle Morne" },
    { name: "Liurnia of the Lakes", th: "ลิวร์เนียแห่งทะเลสาบ", lv: "30–60", area: "base", desc: "ดินแดนทะเลสาบและสถาบันเวท Raya Lucaria" },
    { name: "Caelid", th: "เคลิด", lv: "50–70", area: "base", desc: "แผ่นดินเน่าสีแดง ศัตรูแรง ที่อยู่ของ Starscourge Radahn" },
    { name: "Altus Plateau", th: "ที่ราบสูงอัลทัส", lv: "60–80", area: "base", desc: "ทุ่งทองใต้ Erdtree ทางผ่านสู่เมืองหลวง" },
    { name: "Mt. Gelmir", th: "ภูเขาไฟเกลเมียร์", lv: "70–90", area: "base", desc: "ภูเขาไฟที่ตั้งของ Volcano Manor" },
    { name: "Leyndell, Royal Capital", th: "เลย์นเดล เมืองหลวง", lv: "80–100", area: "base", desc: "เมืองหลวงสีทอง ใต้ต้น Erdtree" },
    { name: "Siofra / Ainsel River", th: "แม่น้ำใต้ดิน", lv: "40–90", area: "base", desc: "โลกใต้ดินที่มีท้องฟ้าดาวจำลอง เกี่ยวกับเควสต์ Ranni" },
    { name: "Mountaintops of the Giants", th: "ยอดเขายักษ์", lv: "100–120", area: "base", desc: "ดินแดนหิมะ เป้าหมายคือเผาต้น Erdtree" },
    { name: "Consecrated Snowfield", th: "ทุ่งหิมะศักดิ์สิทธิ์", lv: "110–130", area: "base", desc: "พื้นที่ลับ ทางไปสู่ Haligtree ของ Malenia" },
    { name: "Crumbling Farum Azula", th: "ฟารัม อาซูลาที่ร่วงโรย", lv: "120–140", area: "base", desc: "ซากเมืองมังกรลอยฟ้านอกกาลเวลา" },
    { name: "Gravesite Plain", th: "ที่ราบสุสาน", lv: "DLC", area: "dlc", desc: "จุดเริ่มดินแดนแห่งเงา (Land of Shadow)" },
    { name: "Scadu Altus", th: "สกาดู อัลทัส", lv: "DLC", area: "dlc", desc: "ที่ราบสูงใต้ Scadutree และ Shadow Keep" },
    { name: "Cerulean Coast", th: "ชายฝั่งสีฟ้า", lv: "DLC", area: "dlc", desc: "ชายฝั่งดอกไม้สีฟ้าทางใต้" },
    { name: "Jagged Peak", th: "ยอดเขาฟันเลื่อย", lv: "DLC", area: "dlc", desc: "ถิ่นมังกร ที่อยู่ของ Bayle the Dread" },
    { name: "Abyssal Woods", th: "ป่าเหว", lv: "DLC", area: "dlc", desc: "ป่ามืดที่ต้องลอบเร้น นำไปสู่ Midra" },
    { name: "Enir-Ilim", th: "เอนีร์-อิลิม", lv: "DLC", area: "dlc", desc: "หอคอยสุดท้ายของภาคเสริม" }
  ],

  bosses: [
    { id: "margit", name: "Margit, the Fell Omen", th: "มาร์กิต ลางร้ายผู้ดุร้าย", where: "Stormhill (หน้า Stormveil Castle)", tag: "main", tip: "ซื้อ Margit's Shackle จาก Patches เพื่อตรึงเขาชั่วคราว เรียก Spirit Ash ช่วย ได้ Talisman Pouch" },
    { id: "godrick", name: "Godrick the Grafted", th: "กอดริกผู้ต่อกิ่ง", where: "Stormveil Castle", tag: "shard", tip: "เรียก Spirit Ash ช่วย หลบเข้าหาเขาไม่ใช่ถอยหนี เฟส 2 ระวังไฟจากหัวมังกร" },
    { id: "rennala", name: "Rennala, Queen of the Full Moon", th: "เรนนาลา ราชินีจันทร์เต็มดวง", where: "Raya Lucaria Academy", tag: "shard", tip: "เฟสแรกตีนักเรียนที่เรืองแสงทองเพื่อทำลายโล่ เฟส 2 วิ่งเข้าหาใกล้ ๆ" },
    { id: "radahn", name: "Starscourge Radahn", th: "เรดาห์น ผู้สยบดวงดาว", where: "Redmane Castle, Caelid", tag: "shard", tip: "ใช้ Torrent และเรียก NPC จากป้ายเรียกรอบสนาม ระวังท่าดิ่งจากฟ้าในเฟส 2" },
    { id: "morgott", name: "Morgott, the Omen King", th: "มอร์กอตต์ ราชาผู้เป็นลางร้าย", where: "Leyndell, Royal Capital", tag: "shard", tip: "จังหวะโจมตีหน่วงมาก อย่ากลิ้งเร็วเกินไป เรียก Melina ไม่ได้แต่เรียก NPC ได้" },
    { id: "rykard", name: "Rykard, Lord of Blasphemy", th: "ไรคาร์ด เจ้าแห่งการหมิ่นศักดิ์สิทธิ์", where: "Volcano Manor", tag: "shard", tip: "ใช้ Serpent-Hunter ที่วางอยู่หน้าสนาม บอสง่ายมากเมื่อมีอาวุธนี้" },
    { id: "malenia", name: "Malenia, Blade of Miquella", th: "มาเลเนีย ดาบแห่งมิเกลลา", where: "Elphael, Haligtree", tag: "shard", tip: "ท่า Waterfowl Dance ให้วิ่งออกไกลแล้วกลิ้งสวน เธอฮีลตัวเองทุกครั้งที่โดนเรา" },
    { id: "mohg", name: "Mohg, Lord of Blood", th: "มอห์ก เจ้าแห่งโลหิต", where: "Mohgwyn Palace", tag: "shard", tip: "ใช้ Purifying Crystal Tear ใน Flask of Wondrous Physick ลดดาเมจคำสาปเลือด" },
    { id: "firegiant", name: "Fire Giant", th: "ยักษ์ไฟ", where: "Mountaintops of the Giants", tag: "main", tip: "ขี่ Torrent วนตีข้อเท้าซ้าย เฟส 2 ระวังลูกไฟกลิ้ง" },
    { id: "godskin", name: "Godskin Duo", th: "คู่หูผิวเทพ", where: "Crumbling Farum Azula", tag: "main", tip: "เรียก Spirit Ash ดึงความสนใจ แยกสองตัวออกจากกันให้ได้" },
    { id: "maliketh", name: "Maliketh, the Black Blade", th: "มาลิเคธ ดาบดำ", where: "Crumbling Farum Azula", tag: "main", tip: "ก้าวร้าวมาก กดดันกลับตอนเขาโดดลง ดาเมจทำลาย HP สูงสุดชั่วคราว" },
    { id: "godfrey", name: "Godfrey / Hoarah Loux", th: "ก็อดฟรีย์ / โฮราห์ ลูซ์", where: "Leyndell, Ashen Capital", tag: "main", tip: "เฟส 2 ระวังท่าจับ กลิ้งข้างเมื่อเขากระโดดกระทืบ" },
    { id: "radagon", name: "Radagon & Elden Beast", th: "ราดากอน และ เอลเดน บีสต์", where: "Elden Throne", tag: "main", tip: "บอสสุดท้าย Elden Beast ชอบหนี ใช้ Torrent ไม่ได้ ตามติดและตีขาหลัง" },
    { id: "placidusax", name: "Dragonlord Placidusax", th: "ราชามังกรพลาซิดูแซ็กซ์", where: "Crumbling Farum Azula (ลับ)", tag: "optional", tip: "นอนลงที่จุดสลบบนแท่นหินเพื่อเข้า ตีหัวเพื่อดาเมจสูง" },
    { id: "astel", name: "Astel, Naturalborn of the Void", th: "แอสเทล ผู้เกิดจากความว่าง", where: "Lake of Rot", tag: "optional", tip: "ระวังท่าจับวาร์ป วิ่งออกนอกวงเมื่อดาวตก" },
    { id: "messmer", name: "Messmer the Impaler", th: "เมสเมอร์ ผู้เสียบ", where: "Shadow Keep (DLC)", tag: "dlc", tip: "ใช้เกราะกันไฟ เฟส 2 ระวังงูยักษ์ ตีหลังท่าคอมโบยาว" },
    { id: "rellana", name: "Rellana, Twin Moon Knight", th: "เรลลานา อัศวินจันทร์คู่", where: "Castle Ensis (DLC)", tag: "dlc", tip: "ผสมเวทเพลิงและน้ำแข็ง ท่าจันทร์คู่ให้วิ่งหลบด้านข้าง" },
    { id: "bayle", name: "Bayle the Dread", th: "เบย์ล ผู้น่าสะพรึง", where: "Jagged Peak (DLC)", tag: "dlc", tip: "เรียก Igon จากป้ายเรียกก่อนเข้า ตีขาและหัว" },
    { id: "midra", name: "Midra, Lord of Frenzied Flame", th: "มิดรา เจ้าแห่งเพลิงคลั่ง", where: "Midra's Manse (DLC)", tag: "dlc", tip: "สวมหมวกกันธาตุคลั่งหรือใช้ Clarifying Boluses" },
    { id: "metyr", name: "Metyr, Mother of Fingers", th: "เมไทร์ มารดาแห่งนิ้ว", where: "Finger Ruins of Miyr (DLC)", tag: "dlc", tip: "อยู่ใกล้ตัวเพื่อเลี่ยงเลเซอร์ ระวังท่าระเบิดวงกว้าง" },
    { id: "consort", name: "Promised Consort Radahn", th: "เรดาห์น คู่ครองแห่งพันธสัญญา", where: "Enir-Ilim (DLC)", tag: "dlc", tip: "บอสสุดท้ายของ DLC อัป Scadutree Blessing ให้ได้ 15+ ก่อนสู้" }
  ],

  endings: [
    { name: "Age of Fracture", th: "ยุคแห่งการแตกร้าว", how: "ไม่รับเพลิงคลั่ง — ที่ Fractured Marika เลือก Mend the Elden Ring โดยไม่ใช้ Mending Rune" },
    { name: "Age of the Duskborn", th: "ยุคแห่งความสิ้นหวัง (Duskborn)", how: "จบเควส Fia ได้ Mending Rune of the Death-Prince — ไม่รับเพลิงคลั่ง แล้วใช้รูนนั้นที่ Fractured Marika" },
    { name: "Age of Order", th: "ยุคแห่งระเบียบ", how: "จบเควส Goldmask และ Corhyn ได้ Mending Rune of Perfect Order — ไม่รับเพลิงคลั่ง แล้วใช้รูนนั้น" },
    { name: "Blessing of Despair", th: "พรแห่งความสิ้นหวัง", how: "จบเควส Dung Eater (มอบ Seedbed Curse) ได้ Mending Rune of the Fell Curse — ไม่รับเพลิงคลั่ง แล้วใช้รูนนั้น" },
    { name: "Lord of Frenzied Flame", th: "เจ้าแห่งเพลิงคลั่ง", how: "พบ Three Fingers ใต้ Leyndell — ที่ Fractured Marika เลือก Become the Lord of Frenzied Flame (ยกเลิกได้ด้วย Miquella's Needle ในลาน Placidusax)" },
    { name: "Age of the Stars", th: "ยุคแห่งดวงดาว", how: "จบเควส Ranni และไม่มีเพลิงคลั่ง — หลัง Elden Beast ใช้สัญลักษณ์เรียกสีฟ้าของ Ranni แทนการแตะ Marika" }
  ],

  dlc: {
    facts: [
      "วางจำหน่าย 21 มิถุนายน 2024 บน PS5/PS4/Xbox/PC",
      "ต้องชนะ Starscourge Radahn และ Mohg, Lord of Blood ก่อน แล้วแตะมือที่รังไหมใน Mohgwyn Palace",
      "ระบบเลเวลแยกด้วย Scadutree Fragment (เพิ่มพลังโจมตี/ป้องกัน) และ Revered Spirit Ash (สำหรับ Spirit Ash และ Torrent)",
      "Walkthrough DLC 11 บทอยู่ในหัวข้อ Walkthrough (กดตัวกรอง DLC)",
      "อาวุธประเภทใหม่: Great Katana, Light Greatsword, Backhand Blade, Perfume Bottle, Beast Claw, Throwing Blade, Hand-to-Hand Arts ฯลฯ",
      "เนื้อเรื่องตามรอย Miquella สู่ดินแดนแห่งเงา (Land of Shadow)"
    ]
  },

  tips: [
    { title: "สำรวจก่อนสู้บอสยาก", text: "ติดบอสไหนให้ออกไปสำรวจที่อื่น เก็บเลเวลและอัปอาวุธ แล้วค่อยกลับมา" },
    { title: "อัปอาวุธสำคัญกว่าเลเวล", text: "ตี Smithing Stone ที่ทั่งตีเหล็ก Round Table Hold ดาเมจเพิ่มมากกว่าการอัปค่าสถานะ" },
    { title: "ใช้ Spirit Ash", text: "ได้ Spirit Calling Bell จาก Renna ที่ Church of Elleh หลังได้ Torrent เรียกได้เมื่อเห็นสัญลักษณ์ข้างแถบเลือด" },
    { title: "ใช้ Rune ก่อนตาย", text: "ตายแล้วรูนตกที่จุดตาย ถ้าตายอีกจะหายถาวร อัปเลเวลบ่อย ๆ ที่ Site of Grace" },
    { title: "Golden Seed & Sacred Tear", text: "Golden Seed เพิ่มจำนวนขวด Flask, Sacred Tear เพิ่มปริมาณที่ฟื้นฟู หาได้ใต้ต้นไม้ทองเรืองแสงและในโบสถ์" },
    { title: "Guard Counter", text: "กด R2 ทันทีหลังรับการโจมตีด้วยโล่ ทำดาเมจท่าทางสูงมาก" },
    { title: "Stance Break", text: "โจมตีหนักและกระโดดตีสะสมดาเมจท่าทาง เมื่อศัตรูทรุดลง กด R1 ตรงหน้าเพื่อ Critical" },
    { title: "Stakes of Marika", text: "เสาข้างประตูบอส ถ้าตายจะเกิดใหม่ตรงนั้นแทน Site of Grace" }
  ],

  related: [
    { name: "Elden Ring Nightreign", text: "เกมแยกเล่นร่วม 3 คนแนว Roguelite วางจำหน่าย 30 พฤษภาคม 2025 ใช้ฉากและศัตรูจาก Elden Ring" }
  ]
};
