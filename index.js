//ให้Rungameผ่าน powershellเท่านั้นไม่งั้นอิโมจิจะไม่ขึ้น
const prompt = require("prompt-sync")({ sigint: true });

const hat = "🐭";
const hole = "💩";
const fieldCharacter = "🟫";
const pathCharacter = "🐱";

class Field {
  constructor(field) {
    this._field = field;
    this.x = 0;
    this.y = 0;
    this._field[0][0] = pathCharacter; // เริ่มต้นที่จุด [0][0]
  }

  // เมธอดสำหรับพิมพ์สนาม
  print() {
    this._field.forEach((row) => {
      console.log(row.join(""));
    });
  }

  // เมธอดสำหรับสร้างสนามแบบสุ่ม
  static generateField(height, width, holePercentage = 0.2) {
    const field = [];

    // สร้างตารางเปล่า
    for (let y = 0; y < height; y++) {
      field[y] = [];
      for (let x = 0; x < width; x++) {
        field[y][x] = fieldCharacter;
      }
    }

    // สุ่มวางขี้
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (Math.random() < holePercentage) {
          if (x !== 0 || y !== 0) {
            // ห้ามวางขี้ทับจุดเริ่ม
            field[y][x] = hole;
          }
        }
      }
    }

    // สุ่มวางขี้
    let hatX, hatY;
    do {
      hatX = Math.floor(Math.random() * width);
      hatY = Math.floor(Math.random() * height);
    } while ((hatX === 0 && hatY === 0) || field[hatY][hatX] === hole);

    field[hatY][hatX] = hat;

    return field;
  }

  // เมธอดหลักในการเล่นเกม
  runGame() {
    let playing = true;

    while (playing) {
      console.clear(); // ล้างหน้าจอเก่าทุกครั้งก่อนวาดใหม่
      this.print();

      const direction = prompt(
        "จับหนูให้ได้? (วิธีเล่น w:ขึ้น, s:ลง, a:ซ้าย, d:ขวา): ",
      ).toLowerCase();

      switch (direction) {
        case "w":
          this.y -= 1;
          break;
        case "s":
          this.y += 1;
          break;
        case "a":
          this.x -= 1;
          break;
        case "d":
          this.x += 1;
          break;
        default:
          console.log("กรุณาใส่ w, a, s, หรือ d เท่านั้น");
          continue;
      }

      // ตรวจสอบเงื่อนไขการเล่น
      // 1. เดินออกนอกขอบ
      if (
        this.y < 0 ||
        this.y >= this._field.length ||
        this.x < 0 ||
        this.x >= this._field[0].length
      ) {
        console.log("คุณเดินออกนอกสนามแล้ว! เกมจบแล้ว");
        playing = false;
        break;
      }

      // 2. เดินเหยียบขี้
      if (this._field[this.y][this.x] === hole) {
        console.log("ว๊ายย!!! คุณเหยียบขี้... เกมจบแล้ว");
        playing = false;
        break;
      }

      // 3. จับหนูได้
      if (this._field[this.y][this.x] === hat) {
        console.log("ยินดีด้วย! คุณจับหนูได้แล้ว!");
        playing = false;
        break;
      }

      // อัปเดตตำแหน่งปัจจุบันเป็นทางเดิน
      this._field[this.y][this.x] = pathCharacter;
    }
  }
}

// --- เริ่มทำงาน ---
// กำหนดขนาดสนาม: สูง 5, กว้าง 10, โอกาสเกิดขี้ 20%
const randomField = Field.generateField(5, 10, 0.2);
const myGame = new Field(randomField);

myGame.runGame();
//ให้Rungameผ่าน powershellเท่านั้นไม่งั้นอิโมจิจะไม่ขึ้น!!!!
