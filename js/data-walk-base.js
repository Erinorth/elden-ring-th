/* Walkthrough เกมหลัก — เรียงตามลำดับที่แนะนำ
   type: r = เส้นทาง/Site of Grace, b = บอส, i = ไอเทม, q = เควส NPC, w = ระวังพลาด (missable) */
/* บทลิมเกรฟ คาบสมุทรร่ำไห้ และ Stormveil อยู่ในไฟล์แยก (โหลดก่อนไฟล์นี้) */
window.ER_DATA = Object.assign(window.ER_DATA || {}, {
  walkthrough: (window.ER_DATA.walkLimgrave || []).concat(window.ER_DATA.walkWeepStorm || [], window.ER_DATA.walkLiurnia || [], window.ER_DATA.walkCaelid || [], window.ER_DATA.walkAltus || [], window.ER_DATA.walkUnderground || [], window.ER_DATA.walkLeyndell || [], window.ER_DATA.walkEndgame || [], [
  ])
});
