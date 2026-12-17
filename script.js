const websiteHeight=document.documentElement.scrollHeight
const windowHeight=window.innerHeight

function handleScroll (e) {
    if(e.deltaY > 0){
        if(websiteHeight-windowHeight===Math.floor(window.scrollY)){
            window.scrollTo(0,0);
        }
        console.log(websiteHeight, windowHeight, window.scrollY)
    }
    else{
        if(window.scrollY==0){
            window.scrollTo(0,websiteHeight);
        }
        console.log("upwards")
    }
}
window.addEventListener("wheel", function (e){
    handleScroll(e)
})