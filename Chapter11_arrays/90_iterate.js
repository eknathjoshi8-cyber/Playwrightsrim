let result=["pass","fail","error","skip"];

for(let i=0;i < result.length; i++)
{
console.log(result[i]);
}

for(let res of result)
{
console.log(res);
}

result.forEach((i, index) => {
   
    console.log(i, index);
});