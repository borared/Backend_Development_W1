
//  TODO - You need to import Duration to use it
import Duration from "./Duration.js";

const d1 = Duration.fromMinutesAndSeconds(2, 30); // 150s
 
const d2 = Duration.fromMinutesAndSeconds(1, 45); // 105s

//d1 = 150s, d2 = 105s

//Operation
const d3 = d1.plus(d2); // d3 = 255s for plus operation
console.log(d3.toString()); // "4m 15s"

const d4 = d1.minus(d2); // d4 = 45s for minus operation
console.log(d4.toString()); // "0m 45s"

console.log(d1.toString()); // "2m 30s" (original unchanged)