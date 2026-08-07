const fs = require('fs');
// how to make file in current directory
// fs.writeFileSync('./text.txt',"hey i am text.txt");
// const result = fs.readFileSync("./utkash.txt", "utf-8")
// console.log(result);
// fs.readFile('./utkash.txt', "utf-8",(err, result) => {
//         if(err){
//                 console.log("err",err);
                
//         } else {
//                 console.log(result);
                
//         }

// });

// if we want to add new content add in our txt file then 

fs.appendFileSync('./text.txt', `${Date.now()}they i am add in this text file\n`)

// we can also copy the file from one directory file to another 
fs.copyFileSync("./text.txt", "copy.txt")
