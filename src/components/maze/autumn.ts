import url from './day/autumn.webp?url'
import banksUrl from './day/banks.webp?url'
import tiles from './day/autumn.json'
export async function autumn(read:(url:string)=>Promise<ImageBitmap>,foreground:boolean){
  const [image,banks]=await Promise.all([read(url),foreground?read(banksUrl):undefined])
  return {image,banks,tiles}
}
