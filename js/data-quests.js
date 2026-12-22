/* เควส NPC — สรุปขั้นตอนหลัก ลำดับอาจยืดหยุ่นตามการเล่น */
window.ER_DATA = Object.assign(window.ER_DATA || {}, {
  quests: [
    {
      id: "ranni", name: "Ranni the Witch", th: "แรนนี่ แม่มดแห่งดวงจันทร์", reward: "Dark Moon Greatsword + ฉากจบ Age of the Stars",
      steps: [
        "พบ Renna ที่ Church of Elleh ตอนกลางคืน (หลังได้ Torrent) รับ Spirit Calling Bell",
        "ล้ม Royal Knight Loretta ที่ Caria Manor แล้วขึ้น Ranni's Rise ใน Three Sisters รับใช้ Ranni",
        "คุยกับ Blaidd (Siofra River), Seluvis แล้ว Sellen ที่ Waypoint Ruins — ซื้อ Magic Scorpion Charm จาก Seluvis ก่อนขั้นต่อไป",
        "ล้ม Starscourge Radahn เพื่อเปิด Nokron",
        "เก็บ Fingerslayer Blade ใน Night's Sacred Ground มอบให้ Ranni ได้ Carian Inverted Statue",
        "คุยกับ Iji แล้วขึ้น Renna's Rise (หีบ: Snow Witch Set) ใช้ Waygate ไป Ainsel River Main เก็บ Miniature Ranni",
        "ล้ม Baleful Shadow ใน Nokstella ได้ Discarded Palace Key",
        "เปิดหีบข้าง Rennala ใน Grand Library ได้ Dark Moon Ring",
        "ผ่าน Lake of Rot ล้ม Astel ใน Grand Cloister ออกสู่ Moonlight Altar",
        "Cathedral of Manus Celes: สวม Dark Moon Ring ให้ร่างของ Ranni ได้ Dark Moon Greatsword",
        "หลังล้ม Elden Beast ใช้สัญลักษณ์สีฟ้าข้างร่างของ Marika เพื่อฉากจบ Age of the Stars"
      ]
    },
    {
      id: "alexander", name: "Iron Fist Alexander", th: "อเล็กซานเดอร์ หมัดเหล็ก", reward: "Shard of Alexander",
      steps: [
        "พบนักรบโถติดอยู่ในพื้นที่ลิมเกรฟตอนเหนือ ตีโจมตีหนักช่วยดึงเขาออกมา",
        "พบอีกครั้งที่ Redmane Castle ระหว่างเทศกาล Radahn เรียกเขามาช่วยสู้",
        "พบเขาที่บ่อลาวาใน Mt. Gelmir และต่อมาที่ Jarburg (ลิวร์เนีย)",
        "พบเขาที่ Crumbling Farum Azula และดวลกันเพื่อรับรางวัล"
      ]
    },
    {
      id: "millicent", name: "Millicent", th: "มิลลิเซนต์", reward: "Unalloyed Gold Needle (หากช่วยเธอ)",
      steps: [
        "คุยกับ Gowry ที่ Gowry's Shack (เคลิด)",
        "ล้ม Commander O'Neil ที่ Swamp of Aeonia รับ Unalloyed Gold Needle แล้วมอบให้ Gowry (ได้ Sellia's Secret) — วาร์ปออกแล้วรับเข็มคืน",
        "นำเข็มไปให้ Millicent ที่ Church of the Plague พักแล้วคุยให้หมด รับ Prosthesis-Wearer Heirloom",
        "กลับ Gowry's Shack คุยกับ Millicent แล้วโหลดใหม่ — Gowry เริ่มขายเวท",
        "Millicent ย้ายไปทางเหนือของ Lux Ruins (Altus) — มอบ Valkyrie's Prosthesis จาก Shaded Castle",
        "Windmill Village: เรียกเธอช่วยสู้ Godskin Apostle แล้วคุยที่ Windmill Heights",
        "Mountaintops: คุยกับเธอที่ Ancient Snow Valley Ruins",
        "Elphael (Prayer Room): ล้ม Putrid Tree Spirit แล้วเลือกช่วยเธอ (หรือท้าสู้)"
      ]
    },
    {
      id: "sellen", name: "Sorceress Sellen", th: "แม่มดเซลเลน", reward: "เวทมนตร์ระดับสูง",
      steps: [
        "พบ Sellen ที่ชั้นใต้ดิน Waypoint Ruins (ลิมเกรฟ) ซื้อเวทจากเธอ",
        "ตามหา Primeval Sorcerer Azur (Mt. Gelmir) และ Lusat (Sellia Hideaway) ตามคำขอ",
        "เข้า Raya Lucaria Academy ไปหาร่างของเธอที่ Grand Library",
        "เลือกข้าง Sellen หรือ Witch-Hunter Jerren ซึ่งมีผลต่อบทสรุปเควส"
      ]
    },
    {
      id: "goldmask", name: "Goldmask & Brother Corhyn", th: "โกลด์มาสก์ และ บราเดอร์คอร์ฮิน", reward: "ฉากจบ Age of Order",
      steps: [
        "พบ Corhyn ที่ห้องหลัก Roundtable Hold",
        "ที่ Altus Plateau พบ Corhyn บนถนนทางเหนือของ Altus Highway Junction",
        "พบ Goldmask ส่วนเหนือของสะพาน Forest-Spanning Greatbridge แล้วบอก Corhyn",
        "เมื่อเข้า Leyndell ได้ ทั้งสองอยู่บนหน้าผาตะวันออกของโคลอสเซียม",
        "ได้ Law of Regression (Golden Order Principia หรือซื้อ 10,000 รูน) แล้วร่ายบนข้อความ Regression หน้ารูปปั้นใต้ Erdtree Sanctuary (INT 37) — ต้องทำก่อนเผา Erdtree",
        "บอกความลับกับ Goldmask — ทั้งสองย้ายไปสะพานทางใต้ของ Stargazers' Ruins (Mountaintops)",
        "หลัง Farum Azula: Goldmask ใต้หน้าผาโคลอสเซียมใน Ashen Capital มอบ Mending Rune of Perfect Order"
      ]
    },
    {
      id: "fia", name: "Fia, Deathbed Companion", th: "ฟีอา คู่เคียงข้างเตียงมรณะ", reward: "ฉากจบ Age of Despair",
      steps: [
        "ยอมให้ Fia กอดที่ Roundtable Hold แล้วรับ Weathered Dagger",
        "ส่งมีดให้ D ที่ Roundtable Hold แล้วรอเหตุการณ์ที่ D ถูกสังหาร",
        "ไปที่ Deeproot Depths ล้ม Fia's Champions แล้วคุยกับ Fia ที่ Prince of Death's Throne",
        "มอบ Cursemark of Death (จาก Divine Tower of Liurnia) คุย 3 ครั้ง โหลดพื้นที่ใหม่ เลือก Enter the Deathbed Dream แล้วล้ม Lichdragon Fortissax รับ Mending Rune of the Death-Prince"
      ]
    },
    {
      id: "nepheli", name: "Nepheli Loux & Kenneth Haight", th: "เนเฟลี ลูซ์ และ เคนเน็ธ เฮท", reward: "Nepheli ขึ้นครองปราสาท Stormveil",
      steps: [
        "พบ Nepheli ที่ห้องหน้าบอส Stormveil Castle ช่วยกันล้ม Godrick",
        "ช่วย Kenneth Haight กวาดล้างศัตรูที่ Fort Haight (ลิมเกรฟตะวันออก)",
        "หลังล้ม Godrick คุยกับ Kenneth ที่ห้องบัลลังก์ Stormveil แล้วบอก Nepheli ที่ Roundtable Hold",
        "Nepheli ขึ้นเป็นเจ้าปราสาท ได้รางวัลจาก Kenneth"
      ]
    },
    {
      id: "dungeater", name: "Dung Eater", th: "ผู้กินมูลสัตว์", reward: "ฉากจบ Blessing of Despair",
      steps: [
        "หลังถึง Altus Plateau พบเขาในห้องล็อกที่ Roundtable Hold แสดง Seedbed Curse 1 อัน รับ Sewer-Gaol Key",
        "ปล่อยร่างจริงของเขาในคุก Subterranean Shunning-Grounds",
        "เขาบุกที่คูเมืองนอก Leyndell — ชนะได้ Sword of Milos (ทำเควส Boggart ให้จบก่อน)",
        "มอบ Seedbed Curse รวม 5 อันให้ร่างที่ถูกมัดในคุก — ได้ Mending Rune of the Fell Curse",
        "ห้ามมอบ Seluvis's Potion ให้เขา เควสจะจบทันที"
      ]
    },
    {
      id: "hyetta", name: "Hyetta", th: "ไฮเอตตา", reward: "Frenzied Flame Seal",
      steps: [
        "หลังเควส Irina พบเธอข้าง Lake-Facing Cliffs มอบ Shabriri Grape",
        "มอบองุ่นอีกครั้งทางตะวันตกของ Purified Ruins",
        "ทางเหนือของ Gate Town Bridge มอบองุ่นและบอกว่ามันคืออะไร",
        "Bellum Church: มอบ Fingerprint Grape (จาก Festering Fingerprint Vyke)",
        "Frenzied Flame Proscription: หลังรับเพลิงคลั่งคุยกับเธอจนหมด ได้ Frenzied Flame Seal"
      ]
    },
    {
      id: "leda", name: "Needle Knight Leda (DLC)", th: "อัศวินเข็ม เลดา", reward: "Lacerating/Retaliatory Crossed-Tree หรือ Leda's Rune",
      steps: [
        "คุยกับ Leda ข้างรังไหมของ Miquella หลังล้ม Mohg",
        "พบเธอที่ Highroad Cross (Scadu Altus) คุยจนหมด",
        "ทำลาย Great Rune ของ Miquella (เข้า Shadow Keep หรือข้ามสะพานตะวันออกของ Bonny Village ไปเหนือ) แล้วกลับไปคุย",
        "Shadow Keep หน้าเรือไฟไหม้: เลือกช่วย Leda (ฆ่า Hornsent) หรือช่วย Hornsent",
        "ถ้าช่วย Leda: เธอตามล่า Ansbach ต่อที่ Storehouse First Floor — เลือกข้างอีกครั้ง",
        "Enir-Ilim: การต่อสู้ของพวกพ้อง ได้ Leda's Sword และ Leda's Armor"
      ]
    },
    {
      id: "hornsent", name: "Hornsent (DLC)", th: "ฮอร์นเซนต์", reward: "Falx + ชุด Hornsent หรือ Ash of War: Swift Slash",
      steps: [
        "คุยกับ Hornsent ที่ Three-Path Cross รับ Cross Map",
        "พบเขาที่ Highroad Cross รับ New Cross Map",
        "ทำลาย Great Rune ของ Miquella แล้วคุยอีกครั้ง — เขาไป Shadow Keep",
        "เลือกข้างที่สัญลักษณ์เรียกหน้าเรือไฟไหม้ใน Shadow Keep (ก่อนเข้าห้อง Messmer)",
        "เรียกเขาช่วยสู้ Messmer (ไม่บังคับ) — ถ้าเรียก เขาจะบุกที่ Ancient Ruins of Rauh",
        "มอบ Scorpion Stew จาก Hornsent Grandam ได้ Furnace Visage ×3"
      ]
    },
    {
      id: "ansbach", name: "Sir Ansbach (DLC)", th: "เซอร์ แอนสบาค", reward: "Obsidian Lamina + Furious Blade of Ansbach",
      steps: [
        "คุยกับ Ansbach ที่ Main Gate Cross",
        "หา Miquella's Cross ที่ Belurat และ Scaduview หรือ Cerulean Coast แล้วรายงาน",
        "ทำลาย Great Rune ของ Miquella แล้วคุย — เขาย้ายไป Shadow Keep",
        "Storehouse First Floor: คุยกับ Freyja (ชั้น 7) ก่อน แล้วมอบ Secret Rite Scroll ให้ Ansbach รับ Letter for Freyja",
        "ถ้า Leda ตามล่าเขา เลือกช่วย Ansbach เพื่อให้เขารอด",
        "Enir-Ilim: เรียกเขาช่วยสู้ Promised Consort Radahn แล้วรับของที่เขาทิ้งไว้หลังจบ"
      ]
    }
  ]
});
