//My first java script
/*
console.log("Hello World");
const name = "dx212";
console.log(name);

const appName ="รอเลย";
const passengers = 45;
const islate = true;

const routes = ["NGV-1","NGV-2","NGV-3"];//array
console.log(appName);
console.log(passengers);
console.log(islate);
console.log(routes);

const bus = {                      // object (ก้อนข้อมูล)
  route: "NGV-1",
  passengers: 45,
  late: false,
  plateNumber: "กข 1234",
};
console.log(bus);
console.log(bus.route);
*/
/*
const score = 80;
let grade;

if (score >= 85) {
  grade = "A";
} else if (score >= 80) {
  grade = "B+";
} else if (score >= 75) {
  grade = "B";
} else {
  grade = "ต่ำกว่า B";
}
console.log(grade);
*/

for(let i = 1 ; <= i < 100 ; i++ ){
    console.log("${i} Hello");
}

const students = ["John","Suda","Somchai","Mona","Somsri"];
const scores =[85,46,78,69,99];

function getGrade(score){
    if(score>70){
    return "Pass";
}else{
    return"Fall";
}

getGrade(67);

}
for (let i =0 ; i<students.length, i++)
{
    let grade = getGrade (scores[i]);
    console.log(students[i]);
    console.log(`นักเรียนคนที่ ${1+1} ชื่อ ${students[i]} เกรด ${grade}`);
}

