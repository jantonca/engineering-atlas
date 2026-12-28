// Run in the browser console on /backend-api-and-cloud-basics/ after fonts load.
// Test real text boxes, including multi-line labels and the minimum font size.
(async () => {
  await document.fonts.ready
  const y = scrollY
  const frame = () => new Promise(resolve => requestAnimationFrame(resolve))
  const failures = new Set()
  function check(layer) {
    const labels = [...layer.querySelectorAll('.label')]
    const boxes = labels.map(label => label.getBoundingClientRect())
    const scene = layer.closest('[data-field-scene]').dataset.fieldScene
    boxes.forEach((a,i) => {
      if(a.left < 0 || a.right > innerWidth) failures.add(scene+' clipped '+labels[i].textContent)
      boxes.slice(0,i).forEach((b,j) => {
        if(a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top)
          failures.add(scene+' overlap '+labels[i].textContent+' / '+labels[j].textContent)
      })
    })
  }
  for(const track of document.querySelectorAll('[data-field-scene]')){
    const stage = track.querySelector('.stage')
    const start = scrollY + track.getBoundingClientRect().top - parseFloat(getComputedStyle(stage).top)
    const live = stage.querySelector('.live')
    if(!live.offsetWidth){
      for(const still of stage.querySelectorAll('.still')) if(still.offsetWidth) check(still)
      continue
    }
    for(let i=0;i<=60;i++){
      scrollTo({top:start+(track.offsetHeight-stage.offsetHeight)*i/60,behavior:'instant'})
      await frame()
      await frame()
      if(!i) for(let n=0;n<180 && !track.classList.contains('ready');n++) await frame()
      if(!track.classList.contains('ready')) failures.add(track.dataset.fieldScene+' did not load')
      check(live)
    }
  }
  scrollTo({top:y,behavior:'instant'})
  return [...failures]
})()
