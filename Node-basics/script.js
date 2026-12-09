const fs = require('fs');

fs.rename("output.txt", "output-renamed.txt", (err) => {
    if (err) console.log(err);
    else console.log("File renamed successfully");
})