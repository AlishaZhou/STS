const websiteHeight=document.documentElement.scrollHeight
const windowHeight=window.innerHeight

function handleScroll (e) {
    if(e.deltaY > 0){
        if(websiteHeight-windowHeight===window.scrollY){
            window.scrollTo(0,0)
        }
        console.log("downwards")
    }
    else{
        if(window.scrollY===0){
            window.scrollTo(0,websiteHeight)
        }
        console.log("upwards")
    }
}
window.addEventListener("wheel", function (e){
    handleScroll(e)
})