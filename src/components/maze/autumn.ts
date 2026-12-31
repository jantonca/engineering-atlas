import url from './day/autumn.webp?url'
import tiles from './day/autumn.json'
export async function autumn(read:(url:string)=>Promise<ImageBitmap>){
  return {image:await read(url),tiles}
}
