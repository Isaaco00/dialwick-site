const form=document.querySelector('form')
if(form){
 form.onsubmit=e=>{e.preventDefault();form.reset();form.querySelector('[role]').textContent='Demo complete. Your details passed validation. No booking was made.'}
 form.querySelector('button').disabled=false
}
addEventListener('pageshow',e=>{if(e.persisted)document.querySelector('#wipe').style.transform='translateY(101%)'})
if(window.gsap && window.ScrollTrigger && window.Lenis){
 gsap.registerPlugin(ScrollTrigger)
 gsap.matchMedia().add('(prefers-reduced-motion: no-preference)',()=>{
 const lenis=new Lenis({autoRaf:true})
 lenis.on('scroll',ScrollTrigger.update)
 const head=document.querySelector('h1')
 if(!head.querySelector('span'))head.innerHTML=head.innerHTML.split('<br>').map(t=>'<span style="display:block;overflow:hidden;padding-bottom:.07em;margin-bottom:-.07em"><span style="display:block">'+t+'</span></span>').join('')
 gsap.from('h1 span span',{yPercent:110,duration:.95,stagger:.12,ease:'power4.out'})
 gsap.utils.toArray('section').forEach(s=>{
 const trigger={trigger:s,start:'top 93%',once:true}
 gsap.from(s.querySelectorAll('article>*:not(h1):not(.btn),:scope>div:not(article),:scope>h2,:scope>p'),{scrollTrigger:trigger,y:24,opacity:0,duration:.75,stagger:.09})
 const f=s.querySelector('figure')
 if(f){
 gsap.from(f,{scrollTrigger:{...trigger},scaleX:.87,opacity:0,transformOrigin:'right',duration:1,ease:'power3.out'})
 gsap.fromTo(f.firstChild,{scale:1.036,yPercent:-1.6},{yPercent:1.6,scale:1.036,ease:'none',scrollTrigger:{trigger:f,start:'top bottom',end:'bottom top',scrub:true}})
 }
 })
 if(document.querySelector('.guide')){
 const mm=gsap.matchMedia()
 mm.add({desktop:'(min-width: 1000px) and (min-height: 740px)',all:'all'},ctx=>{
 const pin=ctx.conditions.desktop
 const tl=gsap.timeline({scrollTrigger:{trigger:'.guide',start:pin?'center center':'top 70%',end:pin?'+=130%':'bottom 65%',pin,scrub:.35}})
 const pointer=document.querySelector('.needle')
 const angle={degrees:-64}
 pointer.style.transformOrigin='0px 0px'
 const draw=()=>pointer.setAttribute('transform','rotate('+angle.degrees+' 160 160)')
 draw()
 tl.to(angle,{degrees:64,duration:3,ease:'none',onUpdate:draw},0)
 if(pin)gsap.utils.toArray('.row').forEach((r,i)=>tl.to(r,{x:-18,duration:.45,yoyo:true,repeat:1},i+.05))
 return ()=>{pointer.removeAttribute('transform');pointer.style.removeProperty('transform-origin')}
 })
 }
 const events=new AbortController(),opts={signal:events.signal}
 if(matchMedia('(pointer:fine)').matches)document.querySelectorAll('.btn').forEach(b=>{
 b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.1,y:(e.clientY-r.top-r.height/2)*.2,overwrite:true,duration:.3})},opts)
 b.addEventListener('pointerleave',()=>gsap.to(b,{x:0,y:0,overwrite:true}),opts)
 })
 document.querySelectorAll('a').forEach(a=>a.addEventListener('click',e=>{
 if(a.origin!==location.origin||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
 e.preventDefault();gsap.to('#wipe',{y:'0%',duration:.42,ease:'power3.inOut',onComplete:()=>location.assign(a.href)})
 },opts))
 document.fonts.ready.then(()=>ScrollTrigger.refresh())
 return ()=>{events.abort();lenis.destroy()}
 })
}
