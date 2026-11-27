let formm = document.querySelector("form");

let inp = document.querySelectorAll(".inp");
let bodi = document.querySelector("body");
formm.addEventListener("submit",function(dets){


    dets.preventDefault();

    let divi1 = document.createElement("div");
    divi1.classList.add("w-[400px]", "border", "border-2x", "rounded-2xl", "p-3", "m-3");

    let divi2 = document.createElement("div");
    divi2.classList.add("w-[100px]", "h-[100px]", "rounded-full", "overflow-hidden");

    let img1 = document.createElement("img");
    img1.classList.add("w-full", "h-full", "object-cover" );
    img1.setAttribute("src",inp[2].value);
    divi2.appendChild(img1);

    let h11 = document.createElement("h1");
    h11.classList.add("text-3xl", "font-extrabold");
    h11.textContent = inp[0].value;

    let p1 = document.createElement("p");
    p1.classList.add( "font-bold");
    p1.textContent = inp[1].value;

    
    let p2 = document.createElement("p");
  
    p2.textContent = inp[3].value;

    divi1.appendChild(divi2);
    divi1.appendChild(h11);
    divi1.appendChild(p1);
    divi1.appendChild(p2);

    bodi.appendChild(divi1);

    inp.forEach((val)=>{
        if(val.type!="submit"){
            val.value = "";
        }
    })

    







})