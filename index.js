console.log("Boxes color")
// let boxes=document.getElementsByClassName("box")
let boxes=document.querySelector(".container").children
console.log(boxes)
// document.getElementById("red").style.backgroundColor="red"
// document.getElementById("red").style.color="yellow"

function getrandomcolor() {
    let val=Math.ceil(0+Math.random()*255);
    let val2=Math.ceil(0+Math.random()*255);
    let val3=Math.ceil(0+Math.random()*255);
    
    return `rgb(${val}, ${val2}, ${val3})`
}
   let arr=Array.from(boxes).forEach(e => {
   e.style.backgroundColor=getrandomcolor()
   e.style.color=getrandomcolor()
   console.log(e)
   

})