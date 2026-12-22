/* Walkthrough ช่วงท้ายเกม: Mountaintops, Consecrated Snowfield, Haligtree, Farum Azula, Ashen Capital
   (อ้างอิง Fextralife wiki, ธ.ค. 2026) — ไม่รวมวัตถุดิบคราฟต์และ Golden Rune */
window.ER_DATA = Object.assign(window.ER_DATA || {}, {
  walkEndgame: [
    {
      id: "m01", title: "Forbidden Lands และยอดเขายักษ์ฝั่งตะวันตก", lv: "100–120", part: "base",
      steps: [
        { t: "r", s: "Forbidden Lands", d: "ทางลับปลายตะวันออกของ Capital Outskirts — ทางเดียวไป Grand Lift of Rold" },
        { t: "b", s: "Night's Cavalry → Ash of War: Phantom Slash", d: "ทางตะวันออกของ Site of Grace Forbidden Lands — กลางคืนเท่านั้น" },
        { t: "b", s: "Black Blade Kindred → Gargoyle's Black Axe + Gargoyle's Black Blades", d: "หน้า Grand Lift of Rold" },
        { t: "i", s: "Golden Seed", d: "ใต้ต้นไม้เรืองแสงข้างทางหลักระหว่าง Forbidden Lands กับ Grand Lift of Rold" },
        { t: "r", s: "ใช้ Rold Medallion ขึ้นลิฟต์ (เลือก Hoist medallion)", d: "Melina ให้เหรียญหลังล้ม Morgott — Finger Reader Crone อยู่ที่ฐานลิฟต์" },
        { t: "i", s: "Map (Mountaintops of the Giants, West)", d: "เลยลิฟต์ ตามทางไปแท่นหินทางขวา" },
        { t: "i", s: "Zamor Ruins: Zamor Ice Storm + Smithing-Stone Miner's Bell Bearing [3]", d: "ศพข้างซุ้มหินฝั่งใต้สุด / ห้องใต้ดิน ทางเข้าตะวันตกเฉียงใต้ของซาก" },
        { t: "r", s: "Giants' Mountaintop Catacombs", d: "เหนือจาก Zamor Ruins ไปสะพานที่มี Fire Monk ขอบตะวันออกนำไปประตู — คันโยกเปิดประตูบอส" },
        { t: "i", s: "Fire Monk Ashes", d: "หีบหลังรูปปั้นในทางตันเส้นทางที่ 1" },
        { t: "b", s: "Ulcerated Tree Spirit → Golden Seed + Glovewort Picker's Bell Bearing [2]", d: "Deathroot ในหีบห้องบอส" },
        { t: "r", s: "Castle Sol", d: "ข้ามสะพานเหนือจาก Stargazers' Ruins หรือจาก Minor Erdtree (Mountaintops East)" },
        { t: "i", s: "Castle Sol: Stonesword Key, Cerulean Amber Medallion +1, Sorcerer Painting, Stormhawk Axe", d: "จุดชมวิวเหนือเลยแท่นไม้ (อัศวิน + หมาป่า 2) / ขอบไม้ที่อัศวินดาบคู่เฝ้า / ในอาคาร ลงบันไดลิงจากทางเดิน / กระโดดข้ามกำแพงใกล้อาคารบัลลิสตา" },
        { t: "i", s: "Castle Sol: Somber [8] ×2 + Eclipse Shotel", d: "หลังโบสถ์ (ข้ามกำแพงพัง) และหน้าผาตะวันออกเฉียงใต้ของทางเข้า / แท่นบูชาใน Church of the Eclipse" },
        { t: "b", s: "Commander Niall → Veteran's Prosthesis", d: "ฆ่าอัศวินผี 2 ตัวก่อน" },
        { t: "i", s: "Haligtree Secret Medallion (Left)", d: "หอตะวันออกเฉียงเหนือหลังล้ม Niall" },
        { t: "q", s: "Stargazers' Ruins: เรียก Spirit Jellyfish Ashes ใกล้ประตู → Primal Glintstone Blade", d: "Goldmask, Corhyn และ Hermit Merchant อยู่บนสะพานใต้ Stargazers' Ruins" },
        { t: "b", s: "Lord Contender's Evergaol: Roundtable Knight Vyke → Vyke's Dragonbolt + ชุด Fingerprint", d: "ฝั่งตะวันตกเฉียงใต้ของทะเลสาบน้ำแข็ง" },
        { t: "i", s: "Heretical Rise: Founding Rain of Stars", d: "สะพานล่องหนเริ่มตะวันออกเฉียงเหนือของ Snow Valley Ruins Overlook — ใช้ Rainbow Stone ดูทาง หีบห้องบนสุด" },
        { t: "r", s: "Spiritcaller Cave (Stonesword Key 2 อัน)", d: "ฝั่งตะวันตกของ Freezing Lake" },
        { t: "b", s: "Godskin Apostle + Godskin Noble (วิญญาณ) → Spirit-Caller Snail", d: "ชุด White Reed อยู่ที่ศพข้างต้นไม้ในพุ่มฝั่งใต้" }
      ]
    },
    {
      id: "m02", title: "ยอดเขายักษ์ฝั่งตะวันออก และ Fire Giant", lv: "110–130", part: "base",
      steps: [
        { t: "b", s: "Borealis the Freezing Fog → Dragon Heart", d: "กลางพายุหิมะบนทะเลสาบน้ำแข็ง ตะวันออกเฉียงใต้ของ Freezing Lake (กลางวันมองชัดกว่า)" },
        { t: "r", s: "Guardians' Garrison", d: "ตามทางใต้จาก White Ridge Road ผ่านทะเลสาบน้ำแข็งตะวันออกเฉียงเหนือ" },
        { t: "i", s: "Guardians' Garrison: Stonesword Key, Ash of War: Prelate's Charge", d: "ศพหลัง Big Fire Monk ตรงข้ามบันไดทางเข้า / Scarab โลหะในต้นไม้ขาวนอกป้อม" },
        { t: "b", s: "Chief Guardian Arghanthy → One-Eyed Shield", d: "Giant's Prayerbook ในหีบบนยอดหอตะวันตกเฉียงใต้ (บันไดลิงหลังบอส)" },
        { t: "r", s: "Giant-Conquering Hero's Grave", d: "ที่ราบสูงตะวันออกเฉียงเหนือของ Zamor Ruins — ล่อ Troll ในความมืดมาที่ผนึกพื้นเพื่อเปิดประตูบอส" },
        { t: "i", s: "Flame, Protect Me + Cranial Vessel Candlestand + Giant's Seal", d: "ห้องรูปปั้น Imp (Stonesword Key) / หลังผนึกพื้นห้องที่สอง (Imp 3 ตัว) / Prelate ในชั้นใต้ดิน" },
        { t: "b", s: "Ancient Hero of Zamor → Zamor Curved Sword + ชุด Zamor", d: "บอสของ Giant-Conquering Hero's Grave" },
        { t: "b", s: "Erdtree Avatar → Cerulean Crystal Tear + Crimson Bubbletear", d: "หน้า Minor Erdtree ที่ตายแล้ว ใกล้ Snow Valley Ruins Overlook" },
        { t: "i", s: "Golden Seed", d: "ใต้ต้นไม้เรืองแสงในหุบตะวันออกเฉียงเหนือของ Minor Erdtree (Mountaintops East)" },
        { t: "b", s: "Death Rite Bird → Death Ritual Spear", d: "ขอบกลางระหว่างชั้นล่างกับบน จาก Castle Sol Main Gate ขึ้นที่ราบไปตะวันตก" },
        { t: "q", s: "Juno Hoslow (ภารกิจ Volcano Manor)", d: "สัญลักษณ์บุกตะวันออกของ Shack of the Lofty" },
        { t: "q", s: "Millicent ข้าง Site of Grace Ancient Snow Valley Ruins", d: "คุยให้หมด แล้วเธอจะไป Elphael" },
        { t: "i", s: "Sacred Tear ×2", d: "Church of Repose และ First Church of Marika" },
        { t: "i", s: "Map (Mountaintops of the Giants, East)", d: "เลย Freezing Lake ทางใต้ของค่ายศัตรู ขี่ผ่านโซ่ไปแท่นบูชาฝั่งไกล" },
        { t: "b", s: "Fire Giant → Remembrance of the Fire Giant", d: "Flame Peak — จาก Church of Repose ข้ามสะพานหินแคบไปหมอก — เรียก Alexander ได้จากป้ายในลาน (จำเป็นต่อเควสเขา)" },
        { t: "w", s: "อย่าเพิ่งเผา Erdtree ที่ Forge of the Giants จนกว่าจะเก็บของใน Leyndell และเดินเควสให้พร้อม", d: "จะถูกส่งไป Farum Azula — Roundtable Hold ถูกไฟไหม้, เควส Goldmask/Corhyn และ Nepheli อาจปิด" }
      ]
    },
    {
      id: "m03", title: "Consecrated Snowfield", lv: "115–135", part: "base",
      steps: [
        { t: "r", s: "ที่ Grand Lift of Rold เลือก \"Hoist secret medallion\"", d: "ต้องมี Haligtree Secret Medallion ครบสองซีก (Albus + Castle Sol)" },
        { t: "b", s: "Hidden Path to the Haligtree: Stray Mimic Tear → Blackflame Monk Amon Ashes", d: "Deathroot ในหีบหลังห้องบอส" },
        { t: "i", s: "Hidden Path: Silver Scarab + Spelldrake Talisman +2", d: "หีบหลังกำแพงลวงตา (ลงจากราวพังสู่พื้นล่องหน) / ศพในซอกบนลิฟต์ก่อนประตูบอส" },
        { t: "i", s: "Map (Consecrated Snowfield)", d: "ขึ้นเหนือผ่านหุบน้ำแข็งกลางพื้นที่ แท่นหินอยู่ถัดไป" },
        { t: "i", s: "Golden Seed + Larval Tear", d: "ใต้ต้นไม้เรืองแสงพิงหินสูงระหว่างสอง Site of Grace / Lesser Runebear ปลอมเป็น Wandering Noble ตะวันออกเฉียงใต้ของ Inner Consecrated Snowfield" },
        { t: "b", s: "Night's Cavalry ×2 → ชุด Night's Cavalry + Ancient Dragon Smithing Stone", d: "ตะวันตกเฉียงใต้ของ Inner Consecrated Snowfield เฝ้ารถม้า — กลางคืนเท่านั้น" },
        { t: "b", s: "Putrid Avatar → Ruptured Crystal Tear + Thorny Cracked Tear", d: "Minor Erdtree — จาก Ordina ไปตะวันออกแล้วเลี้ยวเหนือ" },
        { t: "b", s: "Great Wyrm Theodorix → Dragon Heart ×3", d: "จาก Inner Consecrated Snowfield ไปเหนือถึงแม่น้ำน้ำแข็ง แล้วตามไปตะวันออก" },
        { t: "r", s: "Cave of the Forlorn (Stonesword Key 2 อัน)", d: "หุบทางใต้ของ Minor Erdtree — Giant Land Octopus เฝ้าทางเข้า" },
        { t: "b", s: "Misbegotten Crusader → Golden Order Greatsword", d: "ชั้นล่างสุดหลังห้องแมงกะพรุน (ตกลงรู)" },
        { t: "r", s: "Consecrated Snowfield Catacombs", d: "หน้าผาตะวันออก — กับดักพ่นน้ำแข็ง ตีให้มันลด, คันโยกชั้นสามเปิดประตูบอส" },
        { t: "b", s: "Putrid Grave Warden Duelist → Rotten Gravekeeper Cloak", d: "Imp Head (Elder) ในห้องทางตันที่ Erdtree Burial Watchdog เฝ้า" },
        { t: "r", s: "Yelough Anix Tunnel", d: "หน้าผาทางใต้ของ Yelough Anix Ruins ฝั่งตะวันตก" },
        { t: "i", s: "Yelough Anix Tunnel: Alabaster Lord's Sword, Ancient Dragon Smithing Stone, Somber [8] ×2 + [9]", d: "Alabaster Lord / ศพหลังห้องแผ่นไม้ใกล้ประตูแรงโน้มถ่วง / ผนังตามทาง" },
        { t: "b", s: "Astel, Stars of Darkness → Meteorite of Astel", d: "บอสของ Yelough Anix Tunnel" },
        { t: "w", s: "Waygate ไป Mohgwyn Palace ตะวันตกเฉียงเหนือของ Yelough Anix Ruins", d: "ต้องฆ่า Sanguine Noble ที่บุกก่อน" },
        { t: "q", s: "Apostate Derelict: เรียก Latenna ที่ Phillia → Somber Ancient Dragon Smithing Stone", d: "จบเควส Latenna — Silver Mirrorshield บนพื้น, Somber [9] ศพบนเก้าอี้ริมตะวันออก" },
        { t: "b", s: "Death Rite Bird", d: "ต้นแม่น้ำน้ำแข็งตะวันออกเฉียงใต้ของ Apostate Derelict — กลางคืน" },
        { t: "r", s: "Ordina, Liturgical Town: จุดเทียน 4 จุดใน Evergaol", d: "เข้า Evergaol ที่รูปปั้น Imp ปลายอาคาร — Lesser Black Knife Assassin ล่องหน (Sentry's Torch ช่วยมองเห็น) ได้ชุด Black Knife" },
        { t: "r", s: "จุดเทียนครบแล้วขึ้นบันไดสูงไป Waygate สู่ Miquella's Haligtree", d: "" }
      ]
    },
    {
      id: "m04", title: "Miquella's Haligtree", lv: "120–140", part: "base",
      steps: [
        { t: "i", s: "Stonesword Key", d: "ศพปลายกิ่งตรง Haligtree Canopy ทันทีที่มาถึง" },
        { t: "i", s: "Oracle Envoy Ashes + Lost Ashes of War", d: "ยอดกิ่งขึ้นบนหลังเคลียร์ Oracle Envoy / ศพบนแท่นตะวันตกเฉียงใต้ของจุดนั้น" },
        { t: "i", s: "Prattling Pate \"My Beloved\" + Numen's Rune", d: "กิ่งบางขวาของ Warming Stone / ศพใต้กิ่งที่ Oracle Envoy ยืน" },
        { t: "i", s: "Pearldrake Talisman +2", d: "แท่นเหนือบันไดลิงที่มีซอมบี้ Leonine Misbegotten เฝ้า" },
        { t: "i", s: "Haligtree Town: Ancient Dragon Smithing Stone, Smithing Stone [8], Somber [8] + [9]", d: "หน้ารูปปั้นหลัง Misbegotten ใหญ่ / อาคารหลัง Misbegotten ตัวแรก / ขอบอาคารตะวันตก / ห้องใกล้มดยักษ์" },
        { t: "i", s: "Viridian Amber Medallion +2 + Hero's Rune [4]", d: "หีบห้องใต้หลังคา / ศาลาซ้าย" },
        { t: "i", s: "Ancient Dragon Smithing Stone (อันที่ 2)", d: "หีบบนยอดบันไดข้างห้อง Loretta" },
        { t: "b", s: "Loretta, Knight of the Haligtree → Loretta's Mastery + Loretta's War Sickle", d: "ลานกลาง — เปิด Site of Grace Haligtree Promenade" }
      ]
    },
    {
      id: "m05", title: "Elphael และ Malenia", lv: "125–150", part: "base",
      steps: [
        { t: "r", s: "หลังล้ม Loretta ลงลิฟต์เลย Haligtree Promenade", d: "Site of Grace: Prayer Room, Elphael Inner Wall, Drainage Channel, Haligtree Roots" },
        { t: "i", s: "Cleanrot Knight Finlay Ashes + Somber Ancient Dragon Smithing Stone", d: "หีบห้องซ้ายของแท่นศาลา / หีบห้องเล็กขึ้นคานค้ำทางเหนือ (Seedbed Curse ทางเหนือห้องนั้น)" },
        { t: "i", s: "Triple Rings of Light", d: "หลังรูปปั้น Imp (Stonesword Key)" },
        { t: "i", s: "Haligtree Soldier Ashes + Haligtree Knight Helm", d: "ข้างถ้วยใหญ่ใกล้บัลลิสตา / ห้องบน ปีนค้ำยัน" },
        { t: "i", s: "Rotten Crystal Sword + Dragoncrest Greatshield Talisman", d: "หีบที่ Lesser Crystalian 3 ตัวเฝ้าหลังราก / หีบบนระเบียงที่ Lesser Kindred of Rot เฝ้า" },
        { t: "i", s: "Miquellan Knight's Sword + ชุด Traveler", d: "หอระฆังขึ้นทางกิ่ง / ห้องดอกไม้แดงใหญ่ใต้บันไดใกล้ลิฟต์" },
        { t: "b", s: "Erdtree Avatar → Lord's Rune", d: "ไม่บังคับ ทางเข้า Inner Wall ฝั่งเหนือ — หลังมันมี Numen's Rune และ Somber Ancient Dragon Smithing Stone บนทางเดิน (wiki.gg ระบุว่า Lord's Rune ดรอปจาก Putrid Avatar แทน — Fextralife ระบุ Erdtree Avatar)" },
        { t: "b", s: "Putrid Avatar → Rotten Staff", d: "ไม่บังคับ ไม่เกิดใหม่" },
        { t: "i", s: "Marika's Soreseal", d: "หลังรูปปั้น Imp (Stonesword Key) ส่วนล่างสุด" },
        { t: "q", s: "Millicent: ล้ม Putrid Tree Spirit ที่ทะเลสาบเน่า → Golden Seed แล้วเลือกช่วยหรือสู้", d: "ถ้าช่วยเธอสู้พี่สาว 4 คน แล้วคุยกับเธอและโหลดใหม่ จะได้ Unalloyed Gold Needle" },
        { t: "i", s: "Ghost-Glovewort Picker's Bell Bearing [3] + Numen's Rune", d: "ลานสุสาน" },
        { t: "w", s: "ทางลัดช่องลิฟต์ไป Haligtree Roots ตกตาย และข้ามของระหว่างทาง", d: "" },
        { t: "b", s: "Malenia, Blade of Miquella → Malenia's Great Rune + Remembrance of the Rot Goddess", d: "ลงบันไดจาก Haligtree Roots — ซ้อน Golden Vow กับ Black Flame's Protection" }
      ]
    },
    {
      id: "m06", title: "Crumbling Farum Azula", lv: "120–150", part: "base",
      steps: [
        { t: "r", s: "คุยกับ Melina ที่ Forge of the Giants เพื่อเผา Erdtree", d: "จะถูกส่งมาที่ Crumbling Farum Azula (ถ้ารับเพลิงคลั่งแล้ว เลือก Listen to the sound of the flames)" },
        { t: "i", s: "Ancient Dragon Smithing Stone", d: "ดรอปจาก Farum Azula Dragon ตัวแรกบนสะพาน" },
        { t: "i", s: "Ancient Dragon Prayerbook + Somberstone Miner's Bell Bearing [4]", d: "พื้นล่างบันไดโถงหลัก / นอกประตู Temple-Facing Balcony" },
        { t: "i", s: "Glovewort Picker's Bell Bearing [3] + Azula Beastman Ashes", d: "ศาลาปลายทะเลสาบ (Lesser Wormface) / แท่นในอาคารใกล้บันได Dragon Temple (Banished Knight เฝ้า)" },
        { t: "b", s: "Godskin Duo → Ash of War: Black Flame Tornado + Smithing-Stone Miner's Bell Bearing [4]", d: "ทำให้ตัวหนึ่งหลับ (Sleep Pot/Sleepbone Arrow) แล้วสู้อีกตัว — เปิด Site of Grace Dragon Temple Altar" },
        { t: "i", s: "Dragon Temple Lift (Stonesword Key): Lord's Rune, Golden Seed, Rune Arc", d: "น้ำพุลาน / แท่นสูง — Golden Lightning Fortification จาก Teardrop Scarab บนทางลาดตะวันตกเฉียงใต้" },
        { t: "q", s: "ดวลกับ Iron Fist Alexander → Shard of Alexander + Alexander's Innards", d: "บริเวณซุ้มที่ถล่ม — Ancient Dragon Apostle's Cookbook [4] ปลายเศษซากลอยถัดไป" },
        { t: "i", s: "Dragoncrest Shield Talisman +2, ชุด Drake Knight, Boltdrake Talisman +2, Dragon Towershield", d: "ซากหลังโซน Crucible Knight / หีบบนลิฟต์วงกลม / ทางข้างเลยศาลามังกร" },
        { t: "i", s: "Somber Ancient Dragon Smithing Stone + Somberstone Miner's Bell Bearing [5]", d: "ศาลาหลังมังกรบนหลังคา / วิหารขวาของทางลาด (Beastman แข็งแรง 2 ตัว)" },
        { t: "b", s: "Recusant Bernahl (ผู้บุก) → ชุด Beast Champion + Blasphemous Claw", d: "กลางสะพานใหญ่ (หลังจบเควส Bernahl และล้ม Rykard) — Old Lord's Talisman ในหอกลมถัดไป" },
        { t: "b", s: "Draconic Tree Sentinel → ชุด Malformed Dragon", d: "บนสะพานใหญ่ (ไม่บังคับ)" },
        { t: "b", s: "Dragonlord Placidusax → Remembrance of the Dragonlord", d: "จาก Beside the Great Bridge ลงลิฟต์ ผ่านโบสถ์ ลงขอบไปซุ้มที่ไม่มีกระดูก แล้ว Lie down — Miquella's Needle อยู่ในลานนี้" },
        { t: "w", s: "ก่อนสู้ Maliketh: Leyndell จะกลายเป็น Ashen Capital ถาวร", d: "เก็บ Bolt of Gransax และของใน Leyndell ให้ครบก่อน" },
        { t: "b", s: "Beast Clergyman / Maliketh, the Black Blade → Remembrance of the Black Blade", d: "Blasphemous Claw ปัดท่าดาบดำได้ — Crimsonburst Crystal Tear ช่วยชดเชยเลือดลด" }
      ]
    },
    {
      id: "m07", title: "Leyndell, Ashen Capital และบทสรุป", lv: "130–150", part: "base",
      steps: [
        { t: "r", s: "หลังล้ม Maliketh จะวาร์ปมาที่ Leyndell, Capital of Ash", d: "" },
        { t: "i", s: "Crimson Amber Medallion +2 + Somber Ancient Dragon Smithing Stone", d: "ศพห้อยคานไม้ (กระโดดลงจากรูท่อ) / ประตูที่เคยเป็น Fortified Manor เลยปีกซากมังกร" },
        { t: "i", s: "Erdtree's Favor +2 + Erdtree Heal", d: "ซากฝังครึ่งตัว ทางลิฟต์ Forbidden Lands และทางบ่อน้ำ / Queen's Bedchamber" },
        { t: "q", s: "Goldmask ใต้หน้าผาตะวันตกเฉียงใต้ของ Site of Grace → Mending Rune of Perfect Order", d: "Corhyn อยู่ฐานหอกยักษ์ — โหลดใหม่ได้ Flail, Corhyn's Bell Bearing, Corhyn's Robe" },
        { t: "b", s: "Sir Gideon Ofnir, the All-Knowing → ชุด All-Knowing + Scepter of the All-Knowing", d: "Erdtree Sanctuary (บันไดโค้งและลิฟต์) — Eternal Darkness สะท้อนเวทเขาได้" },
        { t: "b", s: "Godfrey, First Elden Lord / Hoarah Loux → Remembrance of Hoarah Loux", d: "ลานที่เคยสู้ Morgott — เฟสแรกให้อยู่ใกล้ตัว" },
        { t: "b", s: "Radagon of the Golden Order", d: "ผ่านกำแพงเรืองแสงหลัง Hoarah Loux — Black Knife Tiche และ Lord's Divine Fortification ช่วยได้" },
        { t: "b", s: "Elden Beast → Elden Remembrance", d: "สู้ต่อทันทีหลัง Radagon — ถ้าตายต้องสู้ Radagon ใหม่ (Mimic Tear ช่วยได้)" },
        { t: "w", s: "เลือกฉากจบที่ Fractured Marika (หรือใช้สัญลักษณ์สีฟ้าของ Ranni)", d: "หลังเครดิตเกมจะถามว่าจะเริ่ม NG+ ทันทีไหม — ถ้าไม่ จะกลับไป Roundtable Hold" }
      ]
    }
  ]
});
