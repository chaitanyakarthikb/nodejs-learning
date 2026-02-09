const {Buffer} = require('buffer');

// allocates a buffer of size 10 and then writes hello to the first 5 bytes, each character takes one byte
const buff = Buffer.alloc(10);
buff.write("Hello");
console.log(buff);


const buff_2 = Buffer.from("Namasthey");
console.log(buff_2.toString()); // op = NAMASTHEY
console.log(buff_2.toString("utf-8",0,4)); // op = NAMA


// creating a buffer from "CHaitanya", changing the first character and seeing it
const buff_3 = Buffer.from("CHaitanya");
console.log(buff_3);
buff_3[0] = 0x4A;
console.log(buff_3);
console.log(buff_3.toString());


// concatenating two buffers
const buff_4 = Buffer.from("HElllo");
const buff_5 = Buffer.from("World");
const mergedBuff = Buffer.concat([buff_4,buff_5]);

console.log(mergedBuff.toString())
console.log(mergedBuff.length)
