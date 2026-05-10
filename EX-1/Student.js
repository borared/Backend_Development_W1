import fs from 'fs';

const filePath = "./hello.txt";

async function readAndWriteFile(){
    try{
        // Write to a file (synchronously)
        fs.writeFileSync(filePath, "Hello, Node.js beginner!\n");
        fs.appendFileSync(filePath, "My name is Bora");
        // Read the file (synchronously)
        const content = fs.readFileSync(filePath, "utf8");
        console.log("File content:", content);

    }
    catch(error){
        console.log("Error:", error);
    }
}

readAndWriteFile();
