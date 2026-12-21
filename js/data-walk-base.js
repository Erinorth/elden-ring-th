/* Walkthrough เกมหลัก — เรียงตามลำดับที่แนะนำ
   type: r = เส้นทาง/Site of Grace, b = บอส, i = ไอเทม, q = เควส NPC, w = ระวังพลาด (missable) */
/* บทลิมเกรฟ คาบสมุทรร่ำไห้ และ Stormveil อยู่ในไฟล์แยก (โหลดก่อนไฟล์นี้) */
window.ER_DATA = Object.assign(window.ER_DATA || {}, {
  walkthrough: (window.ER_DATA.walkLimgrave || []).concat(window.ER_DATA.walkWeepStorm || [], window.ER_DATA.walkLiurnia || [], [
    {
      id: "c07", title: "เคลิดและดรากอนแบร์โรว์", lv: "45–75", part: "base",
      steps: [
        { t: "i", s: "Fort Gael: Flame, Grant Me Strength" },
        { t: "b", s: "Gael Tunnel: Magma Wyrm ได้ Moonveil" },
        { t: "i", s: "Street of Sages Ruins: Meteorite Staff + Rock Sling" },
        { t: "b", s: "Swamp of Aeonia: Commander O'Neil ได้ Unalloyed Gold Needle (เควส Millicent)" },
        { t: "q", s: "Gowry's Shack: เริ่มเควส Millicent แล้วมอบเข็มให้ Gowry" },
        { t: "i", s: "Cathedral of Dragon Communion: แลก Dragon Heart เป็นเวทมังกร (Dragonfire ฯลฯ)" },
        { t: "b", s: "Decaying Ekzykes (มังกรเน่า) ทางตะวันออกของเคลิด" },
        { t: "b", s: "Sellia, Town of Sorcery: ดับไฟ 3 จุดเพื่อเปิดประตู — Nox Swordstress & Monk" },
        { t: "i", s: "Sellia Hideaway: Lusat's Glintstone Staff" },
        { t: "i", s: "Fort Faroth (Dragonbarrow): Dectus Medallion (Right) + Radagon's Soreseal" },
        { t: "b", s: "Bestial Sanctum: พบ Gurranq แลก Deathroot เป็นรางวัล" },
        { t: "b", s: "Divine Tower of Caelid: Godskin Apostle ได้ Godslayer's Greatsword (สำหรับ 100%)" },
        { t: "b", s: "Redmane Castle: Starscourge Radahn (เทศกาลรบ) — ใช้ NPC จากป้ายเรียก" },
        { t: "w", s: "หลังล้ม Radahn ดาวจะตกที่ Mistwood (ลิมเกรฟ) เปิดหลุมลงไป Nokron" }
      ]
    },
    {
      id: "c08", title: "โลกใต้ดิน: Siofra, Nokron, Ainsel, Lake of Rot", lv: "50–90", part: "base",
      steps: [
        { t: "r", s: "Siofra River Well (Mistwood) ลงไปที่ Siofra River" },
        { t: "b", s: "Siofra: Ancestor Spirit (จุดตะเกียงครบก่อนเข้าห้องบอส)" },
        { t: "r", s: "หลัง Radahn: หลุมอุกกาบาต Mistwood ลงไป Nokron, Eternal City" },
        { t: "b", s: "Nokron: Mimic Tear (ได้ Silver Tear Mask) และ Mimic Tear Ashes ในเมือง" },
        { t: "b", s: "Nokron: Regal Ancestor Spirit (Hallowhorn Grounds)" },
        { t: "b", s: "Siofra Aqueduct: Valiant Gargoyles (คู่) — ทางไป Deeproot Depths" },
        { t: "i", s: "Night's Sacred Ground (Nokron): Fingerslayer Blade สำหรับเควส Ranni" },
        { t: "r", s: "Ainsel River: ลงผ่าน Ainsel River Well ใน Liurnia" },
        { t: "b", s: "Ainsel River: Dragonkin Soldier of Nokstella" },
        { t: "b", s: "Lake of Rot: Astel, Naturalborn of the Void (เควส Ranni)" },
        { t: "b", s: "Deeproot Depths: Crucible Knight Siluria" },
        { t: "b", s: "Deeproot Depths: Fia's Champions (เควส Fia)" }
      ]
    },
    {
      id: "c09", title: "ที่ราบสูงอัลทัสและภูเขาไฟเกลเมียร์", lv: "60–90", part: "base",
      steps: [
        { t: "r", s: "ขึ้น Grand Lift of Dectus สู่ Altus Plateau" },
        { t: "b", s: "Ancient Dragon Lansseax ทางเหนือของ Altus (สู้ 2 รอบ)" },
        { t: "b", s: "Windmill Village: Godskin Apostle (Dominula)" },
        { t: "b", s: "Shaded Castle: Elemer of the Briar" },
        { t: "b", s: "Wyndham Catacombs: Erdtree Burial Watchdog" },
        { t: "b", s: "Sainted Hero's Grave: Ancient Hero of Zamor" },
        { t: "q", s: "Altus: พบ Goldmask และ Corhyn บนสะพาน (เควส Age of Order)" },
        { t: "r", s: "Mt. Gelmir: Volcano Manor คุยกับ Tanith รับภารกิจลอบสังหาร" },
        { t: "b", s: "Volcano Manor: Abductor Virgins (ยอมให้จับลงไปก็ได้)" },
        { t: "b", s: "Temple of Eiglay: Godskin Noble" },
        { t: "b", s: "Rykard, Lord of Blasphemy — ใช้ Serpent-Hunter" },
        { t: "b", s: "Mt. Gelmir: Full-Grown Fallingstar Beast, Demi-Human Queen Maggie, Magma Wyrm" },
        { t: "q", s: "Hermit Village (Mt. Gelmir): ร่างของ Primeval Sorcerer Azur ได้ Comet Azur" }
      ]
    },
    {
      id: "c10", title: "เมืองหลวง Leyndell", lv: "80–100", part: "base",
      steps: [
        { t: "w", s: "ต้องมี Great Rune อย่างน้อย 2 ชิ้นจึงเข้าเมืองหลวงได้" },
        { t: "b", s: "Capital Outskirts: Draconic Tree Sentinel" },
        { t: "b", s: "Leyndell: Godfrey, First Elden Lord (ร่างทอง)" },
        { t: "q", s: "D และ Fia: เหตุการณ์ใน Roundtable Hold หลังมาถึง Leyndell" },
        { t: "b", s: "Subterranean Shunning-Grounds (ท่อระบายน้ำ): Mohg, the Omen" },
        { t: "w", s: "Frenzied Flame Proscription ใต้ท่อระบายน้ำ: อย่ายอมรับเพลิงคลั่งถ้าไม่ต้องการฉากจบนั้น" },
        { t: "q", s: "พบ Dung Eater ในท่อระบายน้ำ (เควส Blessing of Despair)" },
        { t: "b", s: "Morgott, the Omen King ได้ Morgott's Great Rune" },
        { t: "i", s: "หลังล้ม Morgott ได้ Rold Medallion สำหรับลิฟต์ Grand Lift of Rold" },
        { t: "q", s: "Erdtree Sanctuary: ไขปริศนา Law of Regression ให้ Goldmask" }
      ]
    },
    {
      id: "c11", title: "เส้นทางลับ: Mohgwyn Palace", lv: "90–120", part: "base",
      steps: [
        { t: "r", s: "ทางที่ 1: ทำเควส White Mask Varré จนได้ Pureblood Knight's Medal แล้วใช้วาร์ปไป Mohgwyn" },
        { t: "r", s: "ทางที่ 2: เข้า Waygate ใน Consecrated Snowfield ให้มันวาร์ปไป Mohgwyn" },
        { t: "b", s: "Mohg, Lord of Blood ได้ Mohg's Great Rune (จำเป็นต่อการเข้า DLC)" },
        { t: "w", s: "หลังล้ม Mohg ยังไม่ต้องรีบเข้า DLC — แนะนำจบสายเกมหลักก่อน" }
      ]
    },
    {
      id: "c12", title: "ยอดเขายักษ์และ Haligtree", lv: "100–130", part: "base",
      steps: [
        { t: "b", s: "Forbidden Lands: Black Blade Kindred" },
        { t: "r", s: "ใช้ Rold Medallion ที่ Grand Lift of Rold ขึ้น Mountaintops of the Giants" },
        { t: "b", s: "Freezing Lake: Borealis the Freezing Fog" },
        { t: "b", s: "Castle Sol: Commander Niall ได้ Haligtree Secret Medallion (Right)" },
        { t: "i", s: "Haligtree Secret Medallion (Left) จาก Albus ใน Village of the Albinaurics" },
        { t: "r", s: "ใช้เหรียญครบที่ Grand Lift of Rold ไป Consecrated Snowfield" },
        { t: "r", s: "Ordina, Liturgical Town: จุดคบไฟ 4 จุดเพื่อเปิดทางไป Haligtree" },
        { t: "b", s: "Haligtree: Loretta, Knight of the Haligtree" },
        { t: "b", s: "Elphael: Malenia, Blade of Miquella (บอสที่ยากที่สุดของเกมหลัก)" },
        { t: "b", s: "Fire Giant ที่ Flame Peak" },
        { t: "w", s: "พาเมลิน่าไป Forge of the Giants เพื่อจุดไฟเผา Erdtree — จบเควส NPC ที่ต้องการก่อน เพราะบางเควสพลาดได้หลังจากนี้" }
      ]
    },
    {
      id: "c13", title: "ฟารัม อาซูลา และ บทสรุป", lv: "120–150", part: "base",
      steps: [
        { t: "b", s: "Crumbling Farum Azula: Godskin Duo" },
        { t: "q", s: "Farum Azula: ดวลกับ Iron Fist Alexander (เควส Alexander)" },
        { t: "b", s: "Dragonlord Placidusax (บอสลับ — นอนลงที่จุดในซากแท่นหิน)" },
        { t: "b", s: "Beast Clergyman / Maliketh, the Black Blade" },
        { t: "b", s: "Leyndell, Ashen Capital: Sir Gideon Ofnir, the All-Knowing" },
        { t: "b", s: "Godfrey, First Elden Lord / Hoarah Loux" },
        { t: "b", s: "Radagon of the Golden Order และ Elden Beast — บอสสุดท้าย" },
        { t: "w", s: "เลือกฉากจบ แล้วเกมจะเข้าสู่ NG+ ทันที — ฉากจบอื่นใช้การโหลดเซฟสำรองก่อนบอสสุดท้าย" }
      ]
    }
  ])
});
