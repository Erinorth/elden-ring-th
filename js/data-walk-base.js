/* Walkthrough เกมหลัก — เรียงตามลำดับที่แนะนำ
   type: r = เส้นทาง/Site of Grace, b = บอส, i = ไอเทม, q = เควส NPC, w = ระวังพลาด (missable) */
/* บทลิมเกรฟ คาบสมุทรร่ำไห้ และ Stormveil อยู่ในไฟล์แยก (โหลดก่อนไฟล์นี้) */
window.ER_DATA = Object.assign(window.ER_DATA || {}, {
  walkthrough: (window.ER_DATA.walkLimgrave || []).concat(window.ER_DATA.walkWeepStorm || [], window.ER_DATA.walkLiurnia || [], window.ER_DATA.walkCaelid || [], window.ER_DATA.walkAltus || [], window.ER_DATA.walkUnderground || [], window.ER_DATA.walkLeyndell || [], [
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
