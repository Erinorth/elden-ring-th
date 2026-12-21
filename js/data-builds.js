/* Build ตัวละคร — ค่าสถานะเป้าหมายที่เลเวล 150 (ระดับยอดนิยมสำหรับออนไลน์)
   ตรวจแล้วว่าทุกอาวุธในแต่ละ build ใช้ได้ตามค่าที่ต้องการ (บางชิ้นต้องถือสองมือ)
   stats = [Vigor, Mind, Endurance, Strength, Dexterity, Intelligence, Faith, Arcane] */
window.ER_DATA = Object.assign(window.ER_DATA || {}, {
  builds: [
    {
      id: "bleed", name: "Samurai เลือดไหล", style: "DEX / ARC", cls: "Samurai", diff: 1,
      stats: [60, 15, 23, 14, 45, 9, 8, 55],
      weapons: ["Rivers of Blood", "Uchigatana (+ Ash of War: Seppuku)", "Nagakiba (ถือสองมือ)"],
      talismans: ["Lord of Blood's Exultation", "Shard of Alexander", "Rotten Winged Sword Insignia", "Millicent's Prosthesis"],
      spells: [],
      tip: "สะสมเลือดไหลให้ศัตรูระเบิด HP — เล่นง่ายที่สุดสำหรับมือใหม่ ตั้งแต่ช่วงต้นเกมด้วย Uchigatana"
    },
    {
      id: "mage", name: "นักเวทดวงดาว", style: "INT ล้วน", cls: "Astrologer", diff: 2,
      stats: [55, 37, 15, 12, 14, 80, 7, 9],
      weapons: ["Meteorite Staff (ช่วงต้น)", "Lusat's Glintstone Staff", "Dark Moon Greatsword (ถือสองมือ)"],
      talismans: ["Graven-Mass Talisman", "Magic Scorpion Charm", "Radagon Icon", "Godfrey Icon"],
      spells: ["Rock Sling", "Glintstone Pebble", "Loretta's Greatbow", "Comet Azur"],
      tip: "ยิงจากระยะไกล ใช้ Rock Sling ทำดาเมจท่าทาง ปิดงานด้วย Comet Azur + Cerulean Hidden Tear"
    },
    {
      id: "str", name: "ยักษ์ทุบหนัก", style: "STR", cls: "Hero", diff: 1,
      stats: [60, 12, 40, 77, 14, 7, 8, 11],
      weapons: ["Grafted Blade Greatsword", "Greatsword", "Claymore"],
      talismans: ["Claw Talisman", "Erdtree's Favor", "Radagon's Soreseal", "Shard of Alexander"],
      spells: [],
      tip: "ถืออาวุธสองมือ (STR ×1.5) แล้วกระโดดโจมตี R2 — ทำลายท่าทางบอสเร็วมาก"
    },
    {
      id: "faith", name: "อัศวินศรัทธาเพลิง", style: "FTH / STR", cls: "Confessor", diff: 2,
      stats: [60, 25, 25, 22, 15, 9, 64, 9],
      weapons: ["Blasphemous Blade", "Golden Halberd (ถือสองมือ)", "Finger Seal"],
      talismans: ["Flock's Canvas Talisman", "Shard of Alexander", "Erdtree's Favor", "Radagon's Soreseal"],
      spells: ["Flame, Grant Me Strength", "Golden Vow", "Heal", "Dragonfire"],
      tip: "บัฟตัวเองก่อนสู้ แล้วใช้สกิล Taker's Flames ของ Blasphemous Blade ทั้งตีและดูดเลือด"
    },
    {
      id: "spellblade", name: "ดาบเวทจันทรา", style: "INT / DEX", cls: "Prisoner", diff: 2,
      stats: [60, 25, 20, 16, 33, 60, 6, 9],
      weapons: ["Moonveil", "Dark Moon Greatsword", "Meteorite Staff"],
      talismans: ["Shard of Alexander", "Magic Scorpion Charm", "Erdtree's Favor", "Godfrey Icon"],
      spells: ["Carian Slicer", "Rock Sling", "Terra Magica"],
      tip: "ใช้สกิลอาวุธเป็นหลัก ทั้ง Moonveil และ Dark Moon Greatsword ยิงคลื่นเวทได้"
    },
    {
      id: "quality", name: "นักรบสมดุล", style: "STR / DEX", cls: "Vagabond", diff: 1,
      stats: [60, 12, 35, 50, 47, 9, 9, 7],
      weapons: ["Bloodhound's Fang", "Claymore", "Grafted Blade Greatsword"],
      talismans: ["Erdtree's Favor", "Green Turtle Talisman", "Radagon's Soreseal", "Shard of Alexander"],
      spells: [],
      tip: "ใช้อาวุธกายภาพได้แทบทุกชนิด ปลอดภัย มีโล่ดีจาก Vagabond — สาย 'เล่นตามสัญชาตญาณ'"
    }
  ]
});
