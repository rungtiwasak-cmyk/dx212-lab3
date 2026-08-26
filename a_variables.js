console.log("Hello, World");
const name = "rungtiwa sakda";        // string
let age = 19+1;                    // number
const isStudent = true;          // boolean
const favoriteApps = ["LINE", "TikTok", "IG"];   // array
const me = { name: name, age: age, faculty: "CITU" }; // object
console.log(me);
console.log("แอปโปรด:", favoriteApps[2]);

const score = 84;
let grade;
if (score >= 85) { grade = "A"; }
else if (score >= 80) { grade = "B+"; }
else if (score >= 75) { grade = "B";}
else if (score >= 70) { grade = "C+";}
else if (score >= 65) {grade = "C";}
else if (score >= 60) {grade = "D+";}
else if (score >= 55) {grade = "D";}
else if (score <= 54) {grade = "F";}

console.log(`คะแนน ${score} ได้เกรด ${grade}`);

//Part C
const scores = [72, 88, 95, 60, 81];
let sum = 0;
let max = scores [0]; 
let countAbove80 = 0;

for (let i = 0; i < scores.length; i++) {
  sum = sum + scores[i];

  if (scores[i]>max){
    max = scores[i];
  }
  if(scores [i] > 80){
    countAbove80++
  }

}
console.log("รวม:", sum, "เฉลี่ย:", sum / scores.length);
console.log("สูงสุด", max);
console.log("คนที่ได้คะแนนมากกว่า 80 ", countAbove80, "คน");

//Part D
function getGrade(score) {
  if (score >= 85) return "A";
  else if (score >= 80) return "B+";
  else if (score >= 75) return  "B";
  else if (score >= 70) return  "C+";
  else if (score >= 65) return  "C";
  else if (score >= 60) return  "D+";
  else if (score >= 55) return  "D";
  else if (score <= 54) return  "F";
}

for (let i = 0; i < scores.length; i++) {
  console.log(`คะแนน ${scores[i]} = เกรด ${getGrade(scores[i])}`);
}




