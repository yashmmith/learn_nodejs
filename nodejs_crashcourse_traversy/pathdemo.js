import path from 'path';
import url from 'url';

const filepath='./dir1/dir2/text.txt'
//basename()-returns the last portion of the path
console.log(path.basename(filepath));

//dirname()-returns the directory of the file from the top level 
console.log(path.dirname(filepath));


//extname()-gives the extention name eg -.txt
console.log(path.extname(filepath));

//parse()-returns the path but in a divided fashion 
console.log(path.parse(filepath));

//__dirname(),__filename()return the full path upto the file level and the filepath gives the file name
const __filename=url.fileURLToPath(import.meta.url);//this will give the file name
const __dirname=path.dirname(__filename);//gives the directory 
console.log(__filename,__dirname);

//join() will join the path together
const new_path=path.join(__dirname,"anc.txt");
console.log(new_path);

//resolve()
const new1=path.resolve(__dirname,"anc.txt","fbsdlbfl");
console.log(new1);