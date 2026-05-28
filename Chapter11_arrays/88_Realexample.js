let browser =["chrome","edge","firefox","safari"];
console.log(browser);
console.log(browser.length);

browser.push("opera");
console.log(browser);

//browser.pop();
console.log(browser);

for(let i=0;i<browser.length;i++)
{
console.log(browser[i]);
if (browser[i]==="opera")
{
console.log("browser is remove ");
}
}

