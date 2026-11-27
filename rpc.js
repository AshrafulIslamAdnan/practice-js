let imgi = document.querySelector(".lalon");

window.addEventListener("mousemove",function(dataa){
    imgi.style.top = (dataa.clientY-60) + "px";
    imgi.style.left = (dataa.clientX-160) + "px";
});

let imi = document.querySelectorAll(".lala");

imi.forEach((box) => {

     box.addEventListener("mouseover",function(){
        imgi.setAttribute("src","aaaaa.png");
        window.addEventListener("mousemove",function(dataa){
    imgi.style.top = (dataa.clientY-160) + "px";
    imgi.style.left = (dataa.clientX-260) + "px";
});
})
      box.addEventListener("mouseout",function(){
        imgi.setAttribute("src","Screenshot_2026-11-27_222235-removebg-preview.png");
        window.addEventListener("mousemove",function(dataa){
    imgi.style.top = (dataa.clientY-60) + "px";
    imgi.style.left = (dataa.clientX-160) + "px";
});
})
});