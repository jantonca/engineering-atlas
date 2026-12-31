// Run node src/components/maze/art/ears.js from the root for the close banks.
import {createCanvas} from './node.js'
import {nursery} from '../corn.ts'
import {writeFileSync} from 'node:fs'
const sheet=nursery(), bank=createCanvas(8*122,246*2)
const c=bank.getContext('2d')
for(let i=0;i<8;i++){
  c.drawImage(sheet,(i+(i%3===0?8:0))*122,(5+i%3)*246,122,246,i*122,0,122,246)
  c.drawImage(sheet,i*122,9*246,122,246,i*122,246,122,246)
}
writeFileSync(new URL('../day/ears.webp',import.meta.url),bank.toBuffer('image/webp',85))
