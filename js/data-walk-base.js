/* Walkthrough เกมหลัก — เรียงตามลำดับที่แนะนำ
   type: r = เส้นทาง/Site of Grace, b = บอส, i = ไอเทม, q = เควส NPC, w = ระวังพลาด (missable) */
window.ER_DATA = Object.assign(window.ER_DATA || {}, {
  walkthrough: [
    {
      id: "c01", title: "บทนำ: สุสานร้างและลิมเกรฟตะวันตก", lv: "1–15", part: "base",
      steps: [
        { t: "r", s: "Stranded Graveyard: แพ้ Grafted Scion ตามเนื้อเรื่อง (ชนะได้แต่ไม่จำเป็น)" },
        { t: "r", s: "ลงไปที่ Cave of Knowledge เพื่อเรียนการเล่นพื้นฐาน (ไม่บังคับ แต่มีไอเทม)" },
        { t: "b", s: "Soldier of Godrick — บอสฝึกหัดท้าย Cave of Knowledge" },
        { t: "r", s: "ออกมาที่ First Step แล้วคุยกับ White Mask Varré" },
        { t: "r", s: "Church of Elleh: ซื้อ Crafting Kit และ Torch จาก Merchant Kalé" },
        { t: "w", s: "อย่าเพิ่งสู้ Tree Sentinel หน้าโบสถ์ กลับมาตอนเลเวล 20+ จะได้ Golden Halberd" },
        { t: "i", s: "พัก Site of Grace ครบ 3 จุด (เช่น Church of Elleh, Gatefront) Melina จะมอบ Spectral Steed Whistle (ม้า Torrent)" },
        { t: "i", s: "Gatefront Ruins: หีบชั้นใต้ดิน ได้ Whetstone Knife และ Ash of War: Storm Stomp" },
        { t: "i", s: "กลับไป Church of Elleh ตอนกลางคืน พบ Renna รับ Spirit Calling Bell + Lone Wolf Ashes" },
        { t: "b", s: "Flying Dragon Agheel ที่ Agheel Lake (ไม่บังคับ — ขี่ม้าสู้ได้ง่ายกว่า)" },
        { t: "b", s: "Tree Sentinel (กลับมาทีหลัง) ได้ Golden Halberd" },
        { t: "b", s: "Night's Cavalry บนสะพานใกล้ Agheel Lake ตอนกลางคืน" }
      ]
    },
    {
      id: "c02", title: "ลิมเกรฟตะวันออกและดันเจี้ยนรอบ ๆ", lv: "10–25", part: "base",
      steps: [
        { t: "i", s: "Third Church of Marika: Flask of Wondrous Physick และ Crimson Tear Scarab" },
        { t: "b", s: "Fort Haight: Bloodhound Knight — ยอดป้อมได้ Dectus Medallion (Left)" },
        { t: "q", s: "Mistwood: ได้ยินเสียงหอนของ Blaidd แล้วตามไปพบเขาที่ Mistwood Ruins" },
        { t: "b", s: "Forlorn Hound Evergaol: Bloodhound Knight Darriwil (ร่วมกับ Blaidd) ได้ Bloodhound's Fang" },
        { t: "r", s: "Siofra River Well ใน Mistwood — ทางลงโลกใต้ดิน (กลับมาทีหลังได้)" },
        { t: "b", s: "Groveside Cave: Beastman of Farum Azula" },
        { t: "b", s: "Coastal Cave: Demi-Human Chiefs (2 ตัว)" },
        { t: "b", s: "Murkwater Cave: Patches (ยอมแพ้ได้ เลือกไม่ฆ่าเพื่อให้เขาเป็นพ่อค้า)" },
        { t: "b", s: "Limgrave Tunnels: Stonedigger Troll" },
        { t: "b", s: "Stormfoot Catacombs: Erdtree Burial Watchdog" },
        { t: "b", s: "Murkwater Catacombs: Grave Warden Duelist" },
        { t: "b", s: "Deathtouched Catacombs: Black Knife Assassin ได้ Assassin's Crimson Dagger (และ Uchigatana ในสุสาน)" },
        { t: "b", s: "Summonwater Village: Tibia Mariner" },
        { t: "q", s: "Waypoint Ruins: ล้ม Mad Pumpkin Head ชั้นใต้ดิน พบ Sorceress Sellen" },
        { t: "b", s: "Warmaster's Shack ตอนกลางคืน: Bell Bearing Hunter" },
        { t: "b", s: "Stormhill ตอนกลางคืน: Deathbird ใกล้ Warmaster's Shack" },
        { t: "b", s: "Stormhill Evergaol: Crucible Knight (ยาก กลับมาทีหลังได้)" },
        { t: "i", s: "Stormhill Shack: คุยกับ Roderika รับ Jellyfish Ashes" },
        { t: "b", s: "Erdtree Avatar ที่ Minor Erdtree ทางตะวันตกเฉียงใต้ของลิมเกรฟ" }
      ]
    },
    {
      id: "c03", title: "คาบสมุทรร่ำไห้ (Weeping Peninsula)", lv: "15–35", part: "base",
      steps: [
        { t: "r", s: "ข้าม Bridge of Sacrifice ทางใต้ของลิมเกรฟ" },
        { t: "i", s: "Church of Pilgrimage: Sacred Tear" },
        { t: "b", s: "Tombsward Catacombs: Cemetery Shade" },
        { t: "b", s: "Impaler's Catacombs: Erdtree Burial Watchdog" },
        { t: "b", s: "Earthbore Cave: Runebear" },
        { t: "b", s: "Tombsward Cave: Miranda the Blighted Bloom" },
        { t: "b", s: "Morne Tunnel: Scaly Misbegotten" },
        { t: "b", s: "Weeping Evergaol: Ancient Hero of Zamor" },
        { t: "b", s: "Erdtree Avatar ที่ Minor Erdtree ฝั่งตะวันออกของคาบสมุทร" },
        { t: "b", s: "Night's Cavalry บนถนนสู่ Castle Morne ตอนกลางคืน" },
        { t: "i", s: "Castle Morne: เก็บ Claymore ระหว่างทางขึ้นปราสาท" },
        { t: "b", s: "Castle Morne: Leonine Misbegotten ได้ Grafted Blade Greatsword" }
      ]
    },
    {
      id: "c04", title: "ปราสาท Stormveil และ Roundtable Hold", lv: "20–35", part: "base",
      steps: [
        { t: "b", s: "Stormgate: Margit, the Fell Omen ได้ Talisman Pouch (หา Margit's Shackle จาก Patches ช่วยได้)" },
        { t: "q", s: "Gostoc เฝ้าประตู แนะนำทางข้าง — อย่าเชื่อเขาทั้งหมด" },
        { t: "q", s: "พบ Nepheli Loux หน้าห้องบอส เรียกเธอช่วยสู้ Godrick ได้" },
        { t: "i", s: "Stormveil: Golden Seed และไอเทมอื่น ๆ — สำรวจหลังคาและห้องลับให้ครบ" },
        { t: "b", s: "Godrick the Grafted ได้ Godrick's Great Rune + Remembrance of the Grafted" },
        { t: "r", s: "ไป Roundtable Hold (วาร์ปผ่านแผนที่) พบ Two Fingers, Enia, Hewg ช่างตีเหล็ก, Fia, D, Rogier" },
        { t: "w", s: "คุยกับ Rogier ที่ Roundtable Hold ให้ครบก่อนเขาเสียชีวิต (เควสของเขาเชื่อมกับ Ranni)" },
        { t: "i", s: "Divine Tower of Limgrave (ผ่านกำแพงด้านหลัง Stormveil): เปิดพลัง Godrick's Great Rune" },
        { t: "b", s: "Fringefolk Hero's Grave (Stormhill ต้องผ่านเส้นทางรถม้า): Ulcerated Tree Spirit — ได้ Erdtree's Favor" }
      ]
    },
    {
      id: "c05", title: "ลิวร์เนียแห่งทะเลสาบ ภาคใต้และตะวันตก", lv: "30–55", part: "base",
      steps: [
        { t: "r", s: "จาก Stormveil เดินทางขึ้นเหนือสู่ Lake-Facing Cliffs" },
        { t: "b", s: "Liurnia ตะวันตก: Glintstone Dragon Smarag เฝ้า Academy Glintstone Key (ขโมยกุญแจได้ไม่ต้องสู้)" },
        { t: "b", s: "Bloodhound Knight ใน Lakeside Crystal Cave" },
        { t: "b", s: "Cuckoo's Evergaol: Bols, Carian Knight" },
        { t: "b", s: "Kingsrealm Ruins: Royal Revenant" },
        { t: "b", s: "Ringleader's Evergaol: Black Knife Alecto (ยาก) ได้ Black Knife Tiche" },
        { t: "b", s: "Road's End Catacombs: Spiritcaller Snail" },
        { t: "b", s: "Black Knife Catacombs: Cemetery Shade" },
        { t: "b", s: "Raya Lucaria Crystal Tunnel: Crystalian" },
        { t: "b", s: "Malefactor's Evergaol: Adan, Thief of Fire" },
        { t: "b", s: "Erdtree Avatar 2 ตัว ใน Liurnia (ตะวันออกเฉียงใต้ และ ตะวันตกเฉียงเหนือ)" },
        { t: "q", s: "Slumbering Wolf's Shack ทางตะวันตกของทะเลสาบ: เริ่มเควส Albinauric Latenna" },
        { t: "q", s: "Village of the Albinaurics: ล้ม Omenkiller ช่วย Albus (ได้ครึ่งเหรียญ Haligtree ภายหลัง)" }
      ]
    },
    {
      id: "c06", title: "สถาบัน Raya Lucaria และ Caria Manor", lv: "40–60", part: "base",
      steps: [
        { t: "b", s: "Raya Lucaria Academy: Red Wolf of Radagon" },
        { t: "b", s: "Rennala, Queen of the Full Moon ได้ Great Rune of the Unborn — ใช้ Larval Tear รีเซ็ตค่าสถานะกับเธอได้" },
        { t: "i", s: "Academy: สำรวจห้องสมุดและหลังคา มีเวทและอุปกรณ์สายเวทหลายชิ้น" },
        { t: "w", s: "ไปหาร่างของ Sellen ใน Academy (เควส Sellen)" },
        { t: "b", s: "Caria Manor ทางเหนือ: Royal Knight Loretta ได้ Loretta's Greatbow" },
        { t: "i", s: "Caria Manor: Sword of Night and Flame ในหีบระหว่างทาง" },
        { t: "q", s: "Ranni's Rise (Three Sisters): เข้าร่วมกับ Ranni เริ่มเควสหลัก" },
        { t: "i", s: "Divine Tower of Liurnia (ผ่าน Carian Study Hall): เปิดพลัง Great Rune ของ Rennala" },
        { t: "r", s: "ไป Grand Lift of Dectus ต้องมี Dectus Medallion ทั้งสองครึ่ง หรือใช้ Ruin-Strewn Precipice" },
        { t: "b", s: "Ruin-Strewn Precipice: Magma Wyrm Makar — ทางลับขึ้น Altus" }
      ]
    },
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
  ]
});
