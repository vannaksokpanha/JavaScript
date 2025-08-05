let score=[60,70,80,90,100];
let average=0;
let total=0;
for(i=0;i<score.length;i++){
   total+=score[i];
}
average=total/score.length;
console.log(`Your average is :${average}`);
if (average>50&&average<60){
   console.log('F');
}
else if (average>=60 && average<70){
   console.log('D');
}
else if (average>=70&&average<80){
   console.log('C');
}
else if(average>=80&&average<90){
   console.log('Your grade is: B');
}
else if (average>=90&&average<100){
   console.log('A');
}