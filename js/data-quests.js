/* เควส NPC — สรุปขั้นตอนหลัก ลำดับอาจยืดหยุ่นตามการเล่น */
window.ER_DATA = Object.assign(window.ER_DATA || {}, {
  quests: [
    {
      id: "ranni", name: "Ranni the Witch", th: "แรนนี่ แม่มดแห่งดวงจันทร์", reward: "Dark Moon Greatsword + ฉากจบ Age of the Stars",
      steps: [
        "คุยกับ Renna ที่ Church of Elleh ตอนกลางคืน (หลังได้ Torrent)",
        "ล้ม Rennala แล้วไป Ranni's Rise ทางตะวันตกของลิวร์เนีย ตกลงรับใช้ Ranni",
        "หลังล้ม Starscourge Radahn ดาวตกเปิดทางลงไป Nokron, Eternal City",
        "เก็บ Fingerslayer Blade ที่ Night's Sacred Ground ใน Nokron แล้วนำไปให้ Ranni",
        "ไป Ainsel River หยิบตุ๊กตา Miniature Ranni คุยกับตุ๊กตาที่ Site of Grace",
        "ผ่าน Lake of Rot ล้ม Astel แล้วเปิดหีบเพื่อรับแหวนของ Ranni",
        "สวมแหวนให้ร่างของ Ranni ที่ Cathedral of Manus Celes (Moonlight Altar)"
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
      id: "millicent", name: "Millicent", th: "มิลลิเซนต์", reward: "Millicent's Prosthesis (หากช่วยเธอ)",
      steps: [
        "คุยกับ Gowry ที่ Gowry's Shack (เคลิด)",
        "ล้ม Commander O'Neil ที่ Swamp of Aeonia รับ Unalloyed Gold Needle",
        "มอบเข็มให้ Gowry แล้วนำไปให้ Millicent ที่ Church of the Plague",
        "ตามรอยเธอและช่วยสู้ผ่านป้ายเรียกที่อัลทัส, Mt. Gelmir และยอดเขายักษ์",
        "ที่ Elphael, Haligtree เลือกช่วยเธอสู้กับพี่น้อง (หรือเลือกฝั่งตรงข้าม)"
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
        "หลังล้ม Morgott คุยกับ Corhyn ที่ Roundtable Hold ว่าเขาจะออกตามหา Goldmask",
        "พบทั้งสองบนสะพานที่ Altus Plateau ใกล้ Erdtree-Gazing Hill",
        "ไขปริศนา Golden Order Fundamentalism ใน Leyndell (ใช้ Law of Regression)",
        "หลังล้ม Maliketh ตามหา Goldmask อีกครั้งเพื่อรับ Mending Rune of Perfect Order"
      ]
    },
    {
      id: "fia", name: "Fia, Deathbed Companion", th: "ฟีอา คู่เคียงข้างเตียงมรณะ", reward: "ฉากจบ Age of Despair",
      steps: [
        "ยอมให้ Fia กอดที่ Roundtable Hold และรับ Weathered Dagger ไปส่งให้ D",
        "ส่งมีดให้ D ที่ Roundtable Hold แล้วรอเหตุการณ์ที่ D ถูกสังหาร",
        "ไปที่ Deeproot Depths ตามหา Fia และคุยกับเธอ",
        "ล้ม Lichdragon Fortissax ในความฝันของ Fia แล้วรับ Mending Rune of the Death-Prince"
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
    }
  ]
});
