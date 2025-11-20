let grow = 0

let btn = document.querySelector("button")

let h1 = document.querySelector("h1")
let inner = document.querySelector(".inner")


btn.addEventListener("click" , ()=>{
    btn.style.pointerEvents = "none"

  let int =   setInterval(()=>{

    grow++;
    h1.innerHTML = grow+'%'
    inner.style.width = grow+'%'

},100)
    
setInterval(()=>{
    clearInterval(int)
    btn.innerHTML = "downloaded"
    btn.style.opacity = 0.5
}, 10000)
    
})

