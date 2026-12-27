// Offline. Load houses, lantern, bridge, junction and balcony in a browser.
// await views() returns the data URLs for plates/<name>.webp.
async function views(){
  const files={}
  const canvas=document.createElement('canvas')
  const ctx=canvas.getContext('2d')
  for(const portrait of [false,true])for(const lit of [false,true]){
    const suffix=(portrait?'Phone':'')+(lit?'Lit':'Dark')
    for(const draw of [junction,balcony]){
      const image=new Image()
      const url=URL.createObjectURL(new Blob([draw(lit,portrait)],{type:'image/svg+xml'}))
      try{
        image.src=url
        await image.decode()
        canvas.width=portrait?900:1980
        canvas.height=portrait?1800:1100
        ctx.clearRect(0,0,canvas.width,canvas.height)
        ctx.drawImage(image,0,0,canvas.width,canvas.height)
        files[draw.name+suffix]=canvas.toDataURL('image/webp',.92)
      }finally{URL.revokeObjectURL(url)}
    }
  }
  return files
}
