import os from 'os';
//will give info on the system
//userinfo()-will give info about the current system
console.log(os.userInfo());
console.log(os.userInfo().username);

//totalmem()-gives info about the storage total
console.log(os.totalmem());

//freemem()-gives informat
// ion about the free memory
console.log(os.freemem());

//cpus()-gives info about the cpu about all the cores in an array
console.log(os.cpus());