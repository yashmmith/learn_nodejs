import url, { fileURLToPath } from 'url';

const urlstring='https://www.google.com/search?=hello+world';
//url obejxt gves info about your url 
const urlobj=new URL(urlstring);
console.log(urlobj);
console.log(urlobj.pathname);

//format()-takes a url object and turns it back into a string 
console.log(url.format(urlobj));

//import.meta.url-import.meta provides metadata about the current module  //import.meta.url gibves the file uerl 
console.log(import.meta.url)

//fileURLToPath()-gives ensures correct decoding
console.log(url.fileURLToPath(import.meta.url))

console.log(urlobj.search);
const params=new URLSearchParams(urlobj.search);
console.log(params);

params.append('limit',"5");
// access this parameters in the url
params.delete('limit');