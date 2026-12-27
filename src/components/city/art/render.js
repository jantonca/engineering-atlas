// Offline only. Load houses.js, hillside.js, corner.js, city.js and this file in a browser, then await render().
// Save each data URL as plates/<name>.webp and the returned bounds as bounds.json.
// Diff consecutive exposures so foreground silhouettes occlude light exactly
// as in the drawing. No SVG layout, filters or pixel reads during playback.
async function render(){
  const width = 2000, height = 1000
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d', {willReadFrequently: true})
  const files = {}, bounds = {}
  const parse = day => new DOMParser().parseFromString(paint(day),'image/svg+xml')
  async function exposure(doc) {
    const image = new Image()
    const src = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(doc)], {type:'image/svg+xml'}))
    try {
      image.src = src
      await image.decode()
      canvas.width = width
      canvas.height = height
      ctx.drawImage(image,0,0)
      return ctx.getImageData(0,0,width,height)
    } finally { URL.revokeObjectURL(src) }
  }
  function save(name, next, prev) {
    let l=0,t=0,r=width,b=height
    if(prev) {
      l=width;t=height;r=b=0
      const output = new ImageData(width,height)
      const a=next.data, p=prev.data
      for(let i=0;i<a.length;i+=4){
        if(Math.max(Math.abs(a[i]-p[i]),Math.abs(a[i+1]-p[i+1]),Math.abs(a[i+2]-p[i+2])) < 4) continue
        const x=(i/4)%width,y=Math.floor(i/4/width)
        l=Math.min(l,x);r=Math.max(r,x+1);t=Math.min(t,y);b=Math.max(b,y+1)
        output.data[i]=a[i];output.data[i+1]=a[i+1];output.data[i+2]=a[i+2];output.data[i+3]=a[i+3]
      }
      if (l>=r) throw Error(name + ' has no visible pixels')
      bounds[name]=[l,t,r-l,b-t]
      canvas.width=r-l
      canvas.height=b-t
      ctx.putImageData(output,-l,-t)
    }
    files[name]=canvas.toDataURL('image/webp',prev?.92:.94)
  }
  const day = parse(true)
  day.querySelectorAll('[data-layer="windows"],[data-light]').forEach(node=>node.remove())
  save('day',await exposure(day))
  const doc = parse(false)
  const windows=Array.from(doc.querySelectorAll('[data-layer="windows"]'))
  doc.querySelectorAll('[data-light],[data-layer="windows"]').forEach(node=>node.setAttribute('display','none'))
  let previous=await exposure(doc)
  save('night',previous)
  async function expose(name, nodes){
    for(const node of nodes)node.removeAttribute('display')
    const next=await exposure(doc)
    save(name,next,previous)
    previous=next
  }
  for(let i=0;i<10;i++){
    await expose('homes-'+i,windows.filter((_,j)=>(j*17%10)===i))
  }
  const streets=['bridge','shore','quay','gate','fountain','park','lower','climb','square','arc','west','cross','bend','spine','market','east','terrace','upper','garden','steps','abbey','crown','pass','cut']
  for (const id of streets) await expose(id,doc.querySelectorAll('[data-light="'+id+'"]'))
  return {files,bounds}
}
