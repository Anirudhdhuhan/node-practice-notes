var fs = require("fs");

fs.writeFile("Anirudh.txt", "My name is Anirudh", ()=>{console.log("File Made")});

fs.appendFile("Anirudh.txt", "My Name is anirudh", ()=>{console.log("Changed")});

  fs.readFile("Anirudh.txt","utf-8" ,(err, data) => {
    if (err) {
      console.error("Error reading file:", err);
      return;
    }
    console.log("File Content:", data);
  })

 fs.unlink("Anirudh.txt",()=>{console.log("Deleted")})
