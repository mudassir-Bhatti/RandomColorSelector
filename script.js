//Random color generator

let randomColor=()=>{
    let hex="0123456789ABCDEF";
    let color="#";
    for(let i=0; i<6;i++){
        color+=hex[Math.floor(Math.random()*16)];
    }
    return color;
    // console.log(color);

}
let start=document.querySelector("#start");
let forStop;
start.addEventListener("click",()=>{
    forStop= setInterval(()=>{
        document.querySelector("body").style.backgroundColor=randomColor();

    },1000)

});

let stop=document.querySelector("#stop");

stop.addEventListener("click",()=>{
    clearInterval(forStop);
})
