
    const text=document.querySelector(".Big-text")
   text.innerHTML= text.textContent.split("").map(char=> `<span class='char'>${char}<span/>`).join("")
// console.log(sad)
const chars=document.querySelectorAll('.char')

// console.log(sad)


gsap.fromTo(chars,{
opacity:0,
},{
    stagger:0.5,
    opacity:1,
    duration:1,
    y:-50
})


const tl= gsap.timeline({scrollTrigger:{
// markers:true,
trigger:'.Trigger-for-video',
start:'bottom center',
end:'350 center',
scrub:1,
}})

tl.to('.big-video',{
    width:'100%',
    duration:1,
})

const tl2= gsap.timeline({scrollTrigger:{
// markers:true,
trigger:'.contain-pinned-sections',
start:'180 top',
end:'550 top',
scrub:true,
pin:true,
ease:'power3.out'
}})

tl2.fromTo('.big-text',{
    opacity:1,
},{
    opacity:1,
    duration:2,
    y:-5,
    x:-940
})


  function sad() {
    const menu_img=document.body.querySelector(".menu-img")
    const parent_of_li=document.body.querySelector(".contain-li")

    menu_img.addEventListener("click",()=>{
    parent_of_li.classList.toggle("hidden")
    })
  }

  sad()
