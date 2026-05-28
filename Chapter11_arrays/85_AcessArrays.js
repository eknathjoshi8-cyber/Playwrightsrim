let scores=["pass","fail","skip"];

console.log(scores);
console.log(scores[0]);
console.log(scores[1]);
console.log(scores[2]);
console.log(scores.at(-1));
console.log(scores.at(-2));
console.log(scores.at(-3));

//mdify

scores[1]="blocked";
console.log(scores[1]);