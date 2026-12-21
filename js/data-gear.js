/* อาวุธ ไอเทม ทาลิสแมน Spirit Ash และเวทมนตร์ */
window.ER_DATA = Object.assign(window.ER_DATA || {}, {
  /* req = [STR, DEX, INT, FTH, ARC] */
  weapons: [
    { name: "Uchigatana", th: "อุจิกาทานะ", type: "katana", req: [11, 15, 0, 0, 0], where: "คลาส Samurai เริ่มต้น / ศพแขวนใน Deathtouched Catacombs (Stormhill)", note: "ติดสถานะเลือดไหล ใช้ได้ทั้งเกม" },
    { name: "Rivers of Blood", th: "สายธารโลหิต", type: "katana", req: [12, 18, 0, 0, 20], where: "ล้ม Bloody Finger Okina ที่ Church of Repose (ยอดเขายักษ์)", note: "สกิล Corpse Piler ฟันเลือดไหลรัว ๆ" },
    { name: "Moonveil", th: "มูนเวล", type: "katana", req: [12, 18, 23, 0, 0], where: "ล้ม Magma Wyrm ใน Gael Tunnel (เคลิด)", note: "ดาบสาย INT/DEX สกิลปล่อยคลื่นแสงจันทร์" },
    { name: "Nagakiba", th: "นากาคิบะ", type: "katana", req: [18, 22, 0, 0, 0], where: "จากเควส Bloody Finger Hunter Yura", note: "ระยะยาวที่สุดในกลุ่ม Katana" },
    { name: "Bloodhound's Fang", th: "เขี้ยวสุนัขล่าเลือด", type: "curved", req: [18, 17, 0, 0, 0], where: "ล้ม Bloodhound Knight Darriwil ใน Forlorn Hound Evergaol (ลิมเกรฟ)", note: "Curved Greatsword แรงมากช่วงต้นเกม" },
    { name: "Claymore", th: "เคลย์มอร์", type: "sword", req: [16, 13, 0, 0, 0], where: "Castle Morne (คาบสมุทรร่ำไห้)", note: "ดาบใหญ่ใช้ง่าย ฟันเป็นวงกว้าง" },
    { name: "Grafted Blade Greatsword", th: "ดาบต่อกิ่ง", type: "sword", req: [40, 14, 0, 0, 0], where: "ล้ม Leonine Misbegotten ที่ Castle Morne", note: "Colossal Sword ดาเมจสูง หนักมาก" },
    { name: "Godslayer's Greatsword", th: "ดาบสังหารเทพ", type: "sword", req: [20, 22, 0, 20, 0], where: "Divine Tower of Caelid", note: "ดาบไฟดำ ทำดาเมจตาม % HP" },
    { name: "Sword of Night and Flame", th: "ดาบรัตติกาลและเพลิง", type: "sword", req: [12, 12, 24, 24, 0], where: "หีบใน Caria Manor (ลิวร์เนีย)", note: "สกิลยิงลำแสงเวท/พ่นไฟ สำหรับสาย INT+FTH" },
    { name: "Dark Moon Greatsword", th: "ดาบจันทร์ทมิฬ", type: "sword", req: [16, 11, 38, 0, 0], where: "รางวัลเควส Ranni the Witch", note: "ดาบธาตุน้ำแข็งสาย INT ระดับตำนาน" },
    { name: "Reduvia", th: "รีดูเวีย", type: "dagger", req: [5, 13, 0, 0, 13], where: "ล้ม Bloody Finger Nerijus ที่บุกเข้ามาใกล้ Murkwater Cave (ลิมเกรฟ)", note: "มีดสั้นยิงคลื่นเลือด" },
    { name: "Golden Halberd", th: "ง้าวทองคำ", type: "polearm", req: [30, 14, 0, 12, 0], where: "ล้ม Tree Sentinel บนถนนไป Church of Elleh (ลิมเกรฟ)", note: "ระยะไกล สกิล Golden Vow เพิ่มพลังโจมตี" },
    { name: "Blasphemous Blade", th: "ดาบหมิ่นศักดิ์สิทธิ์", type: "remembrance", req: [22, 15, 0, 21, 0], where: "แลก Remembrance of the Blasphemous (Rykard) กับ Enia", note: "สกิลดูดเลือดคืนเมื่อโจมตีโดน" },
    { name: "Starscourge Greatsword", th: "ดาบคู่ผู้สยบดวงดาว", type: "remembrance", req: [38, 12, 15, 0, 0], where: "แลก Remembrance of the Starscourge (Radahn)", note: "ดาบคู่แรงโน้มถ่วง" },
    { name: "Hand of Malenia", th: "หัตถ์มาเลเนีย", type: "remembrance", req: [16, 48, 0, 0, 0], where: "แลก Remembrance of the Rot Goddess (Malenia)", note: "ได้ท่า Waterfowl Dance" },
    { name: "Mohgwyn's Sacred Spear", th: "หอกศักดิ์สิทธิ์โมห์ก", type: "remembrance", req: [24, 14, 0, 0, 27], where: "แลก Remembrance of the Blood Lord (Mohg)", note: "สาย ARC ระเบิดเลือดวงกว้าง" },
    { name: "Meteorite Staff", th: "ไม้เท้าอุกกาบาต", type: "staff", req: [6, 0, 18, 0, 0], where: "Street of Sages Ruins (เคลิด)", note: "เพิ่มพลังเวท Gravity ไม้เท้าสายเวทที่ดีที่สุดช่วงต้น" },
    { name: "Lusat's Glintstone Staff", th: "ไม้เท้าลูแซต", type: "staff", req: [10, 0, 52, 0, 0], where: "Sellia Hideaway (เคลิด)", note: "พลังเวทสูงสุด แต่ใช้ FP เพิ่มขึ้น" },
    { name: "Finger Seal", th: "ตรานิ้ว", type: "seal", req: [0, 0, 0, 10, 0], where: "คลาส Prophet/Confessor เริ่มต้น / ซื้อจาก Twin Maiden Husks", note: "ตราพื้นฐานสำหรับ Incantation" },
    { name: "Longbow", th: "ธนูยาว", type: "bow", req: [9, 11, 0, 0, 0], where: "คลาส Samurai เริ่มต้น", note: "ใช้ล่อศัตรูทีละตัว" }
  ],

  weaponTypes: {
    katana: "Katana", curved: "Curved Greatsword", sword: "ดาบใหญ่", dagger: "มีดสั้น",
    polearm: "ง้าว/หอก", remembrance: "Remembrance", staff: "ไม้เท้าเวท", seal: "ตรา Faith", bow: "ธนู"
  },

  items: [
    { name: "Spectral Steed Whistle", th: "นกหวีดม้าวิญญาณ", where: "Melina มอบให้หลังพัก Site of Grace ครั้งที่ 3 ในลิมเกรฟ", use: "เรียกม้า Torrent ขี่และกระโดดสองจังหวะ" },
    { name: "Spirit Calling Bell", th: "ระฆังเรียกวิญญาณ", where: "Renna ที่ Church of Elleh ตอนกลางคืน (หลังได้ Torrent)", use: "เรียก Spirit Ash มาช่วยสู้ ได้ Lone Wolf Ashes มาด้วย" },
    { name: "Flask of Wondrous Physick", th: "ขวดยาวิเศษ", where: "Third Church of Marika (ลิมเกรฟตะวันออก)", use: "ผสม Crystal Tear 2 ชนิดทำบัฟส่วนตัว" },
    { name: "Whetstone Knife", th: "มีดลับคม", where: "หีบใต้ดิน Gatefront Ruins (ลิมเกรฟ)", use: "ใส่ Ash of War และเปลี่ยนธาตุอาวุธ" },
    { name: "Talisman Pouch", th: "กระเป๋าทาลิสแมน", where: "ล้ม Margit, the Fell Omen", use: "เพิ่มช่องใส่ทาลิสแมน +1 (มีทั้งหมด 3 ใบ)" },
    { name: "Golden Seed", th: "เมล็ดทอง", where: "ใต้ต้นไม้ทองเรืองแสงทั่วแผนที่", use: "เพิ่มจำนวนขวด Flask ที่ Site of Grace" },
    { name: "Sacred Tear", th: "น้ำตาศักดิ์สิทธิ์", where: "ตามโบสถ์ (Church) ต่าง ๆ", use: "เพิ่มปริมาณ HP/FP ที่ขวดฟื้นฟู" },
    { name: "Smithing Stone / Somber", th: "หินตีเหล็ก", where: "เหมืองและอุโมงค์ / Somber จากบอสและสุสาน", use: "อัปอาวุธปกติถึง +25 / อาวุธพิเศษถึง +10" },
    { name: "Stonesword Key", th: "กุญแจดาบหิน", where: "ซื้อจาก Twin Maiden Husks และเก็บได้ทั่วไป", use: "ปลดรูปปั้น Imp เปิดทางลับ" },
    { name: "Dectus Medallion", th: "เหรียญเดคตัส", where: "ครึ่งซ้าย Fort Haight / ครึ่งขวา Fort Faroth", use: "เปิด Grand Lift of Dectus ขึ้นที่ราบสูงอัลทัส" },
    { name: "Memory Stone", th: "หินความทรงจำ", where: "ยอดหอคอยต่าง ๆ / ซื้อจาก Twin Maiden Husks", use: "เพิ่มช่องจำเวทมนตร์" },
    { name: "Larval Tear", th: "น้ำตาตัวอ่อน", where: "ล้มศัตรูตัวเรืองแสงพิเศษ", use: "รีเซ็ตค่าสถานะ (Rebirth) กับ Rennala หลังล้มเธอแล้ว" },
    { name: "Rune Arc", th: "รูนอาร์ก", where: "ดรอปจากศัตรูบางตัว / Church", use: "เปิดพลัง Great Rune ที่สวมอยู่" },
    { name: "Grave Glovewort", th: "ดอกไม้สุสาน", where: "สุสาน (Catacombs) และแม่น้ำใต้ดิน", use: "ให้ Roderika ที่ Roundtable Hold อัป Spirit Ash" }
  ],

  talismans: [
    { name: "Erdtree's Favor", th: "พรแห่งต้นเอิร์ด", where: "Fringefolk Hero's Grave (ประตูหมอกใน Stranded Graveyard)", effect: "เพิ่ม HP, Stamina และน้ำหนักแบก" },
    { name: "Radagon's Soreseal", th: "ตราแผลราดากอน", where: "Fort Faroth (เคลิด)", effect: "+5 Vigor/Endurance/STR/DEX แต่รับดาเมจมากขึ้น" },
    { name: "Green Turtle Talisman", th: "ทาลิสแมนเต่าเขียว", where: "ห้องใต้ดินหลังรูปปั้น Imp ชาน Summonwater Village (ลิมเกรฟ)", effect: "ฟื้น Stamina เร็วขึ้น" },
    { name: "Shard of Alexander", th: "เศษของอเล็กซานเดอร์", where: "รางวัลเควส Iron Fist Alexander", effect: "เพิ่มดาเมจสกิลอาวุธ" }
  ],

  spiritAshes: [
    { name: "Lone Wolf Ashes", th: "หมาป่าเดียวดาย", where: "Renna มอบให้พร้อม Spirit Calling Bell", note: "หมาป่า 3 ตัว ดึงความสนใจบอสได้ดี" },
    { name: "Jellyfish Ashes", th: "แมงกะพรุน", where: "Roderika ที่ Stormhill Shack", note: "ยิงพิษจากระยะไกล อยู่ได้นาน" },
    { name: "Black Knife Tiche", th: "มีดดำทิเช่", where: "ล้ม Black Knife Alecto ที่ Ringleader's Evergaol (ลิวร์เนีย)", note: "เร็วและหลบเก่ง ทำดาเมจตาม % HP" },
    { name: "Mimic Tear Ashes", th: "ร่างเงาเลียนแบบ", where: "Nokron, Eternal City", note: "ก๊อปตัวเราพร้อมอุปกรณ์ทั้งหมด ดีที่สุดในเกม" },
    { name: "Latenna the Albinauric", th: "ลาเทนนา", where: "จบเควส Albinauric Latenna (ลิวร์เนีย)", note: "ยิงธนูเวทจากระยะไกล" }
  ],

  spells: [
    { kind: "sorcery", name: "Glintstone Pebble", th: "หินเวทแวววาว", where: "คลาส Astrologer / ซื้อจาก Sorceress Sellen", note: "เวทพื้นฐาน ใช้ FP น้อย" },
    { kind: "sorcery", name: "Rock Sling", th: "หินขว้างแรงโน้มถ่วง", where: "Street of Sages Ruins (เคลิด)", note: "ดาเมจกายภาพสูง ทำลายท่าทางดี" },
    { kind: "sorcery", name: "Loretta's Greatbow", th: "ธนูใหญ่ลอเร็ตตา", where: "ล้ม Royal Knight Loretta ที่ Caria Manor", note: "ยิงไกลมาก ใช้ล่อศัตรู" },
    { kind: "sorcery", name: "Comet Azur", th: "ดาวหางอาซูร์", where: "Primeval Sorcerer Azur, Hermit Village (Mt. Gelmir)", note: "ลำแสงทำลายล้าง ต้อง INT 60" },
    { kind: "incant", name: "Flame, Grant Me Strength", th: "เพลิงเอ๋ย มอบพลัง", where: "Fort Gael (เคลิด)", note: "บัฟดาเมจกายภาพและไฟ 20% ทุกบิลด์ใช้ได้" },
    { kind: "incant", name: "Dragonfire", th: "เพลิงมังกร", where: "แลก Dragon Heart ที่ Cathedral of Dragon Communion (เคลิด)", note: "พ่นไฟต่อเนื่อง" },
    { kind: "incant", name: "Bestial Sling", th: "ก้อนหินอสูร", where: "Gurranq ที่ Bestial Sanctum (มอบ Deathroot)", note: "ร่ายเร็ว ต้องการ FTH น้อย" },
    { kind: "incant", name: "Heal", th: "รักษา", where: "ซื้อจาก Brother Corhyn ที่ Roundtable Hold", note: "ฟื้น HP ให้ตัวเองและเพื่อนรอบตัว" }
  ]
});
