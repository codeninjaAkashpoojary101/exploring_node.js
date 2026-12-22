// // const fs=require('fs');
// // fs.writeFileSync('one.js','');

// // fs.appendFile(
// //     console.log("hello world")

// // )

// const fs = require('fs');

// fs.writeFileSync('one.js', 'Hello World');

// console.log('hiiiiiiiiiiiiiiiiiiiiiiii from another filee ,created ub ');




const fs = require ("fs");

/*


fs.writeFile("Result.txt","hello world",(err)=>{            //creates a new file if not existed and replace the contenct if already existed 
    if (err) throw err ;
    console.log("file created");

})

const data =fs.readFile("result.txt","utf8",(err,data)=>{     // notice the case sensitive  
    if(err) throw err;
    console.log ("data fetched ");

    console.log (data);
})
//console.log doesnt prints bcz readFile() is asynchronouse 


fs.appendFile("result.txt","\n name : xyz \n rollno : 1234" ,(err)=>{
    if(err) throw err ;
    console.log ("uppended successfuly ");

})


*/

fs.rename("Result.txt","output.txt",(err)=>{
    if(err) {
        console.log("error ",err.message);
    };
})