let logo=document.querySelector(".logo");

gsap.fromTo(".logo",{opacity:0,y:20,x:0,duration:3},{y:0,x:0,opacity:1,ease:"rough",duration:3})

gsap.from(".good_evening",{xPercent:-100,opacity:0,duration:1})
gsap.from(".userInput",{opacity:0,duration:1,y:50})
