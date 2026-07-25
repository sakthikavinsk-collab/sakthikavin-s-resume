// ===================================
// MARVEL AI PORTFOLIO JAVASCRIPT
// ===================================



// LOADER ANIMATION

window.addEventListener("load",()=>{

    const loader = document.getElementById("loader");


    setTimeout(()=>{

        loader.style.opacity="0";

        loader.style.visibility="hidden";

        loader.style.transition="1s";

    },2000);


});






// NAVBAR EFFECT


const header = document.querySelector("header");


window.addEventListener("scroll",()=>{


    if(window.scrollY > 80){


        header.style.background =
        "rgba(0,0,0,0.95)";


        header.style.boxShadow =
        "0 0 25px red";


    }

    else{


        header.style.background =
        "rgba(0,0,0,0.7)";


        header.style.boxShadow =
        "none";


    }


});








// TYPING EFFECT


const heading =
document.querySelector(".hero-content h2");


const text =
"Artificial Intelligence & Data Science Student";


let i=0;


heading.innerHTML="";



function typing(){


    if(i < text.length){


        heading.innerHTML += text.charAt(i);


        i++;


        setTimeout(typing,80);


    }


}



typing();









// SCROLL REVEAL


const revealItems =
document.querySelectorAll(
".about-box,.skill-card,.project-card"
);



revealItems.forEach(item=>{


    item.style.opacity="0";

    item.style.transform="translateY(60px)";

    item.style.transition="0.8s";


});




function reveal(){


    revealItems.forEach(item=>{


        let top =
        item.getBoundingClientRect().top;


        let height =
        window.innerHeight;



        if(top < height-100){


            item.style.opacity="1";


            item.style.transform=
            "translateY(0)";


        }


    });


}



window.addEventListener(
"scroll",
reveal
);


reveal();








// PROFILE 3D EFFECT


const profile =
document.querySelector(".hero-image img");



document.addEventListener(
"mousemove",
(e)=>{


    let x =
    (window.innerWidth/2 - e.clientX)/40;


    let y =
    (window.innerHeight/2 - e.clientY)/40;



    profile.style.transform =
    `rotateY(${x}deg) rotateX(${y}deg)`;


});




profile.addEventListener(
"mouseleave",
()=>{


profile.style.transform =
"rotateY(0deg) rotateX(0deg)";


});








// BUTTON GLOW EFFECT


const buttons =
document.querySelectorAll(".buttons a");



buttons.forEach(button=>{


button.addEventListener(
"mouseenter",
()=>{


button.style.boxShadow =
"0 0 40px red";


});



button.addEventListener(
"mouseleave",
()=>{


button.style.boxShadow =
"none";


});


});









// BACK TO TOP BUTTON


const topBtn =
document.createElement("button");


topBtn.innerHTML="↑";


document.body.appendChild(topBtn);



topBtn.style.position="fixed";

topBtn.style.right="25px";

topBtn.style.bottom="25px";

topBtn.style.width="50px";

topBtn.style.height="50px";

topBtn.style.borderRadius="50%";

topBtn.style.background="red";

topBtn.style.color="white";

topBtn.style.border="none";

topBtn.style.fontSize="25px";

topBtn.style.cursor="pointer";

topBtn.style.display="none";

topBtn.style.zIndex="999";






window.addEventListener(
"scroll",
()=>{


if(window.scrollY > 500){


    topBtn.style.display="block";


}

else{


    topBtn.style.display="none";


}


});





topBtn.onclick=()=>{


window.scrollTo({

top:0,

behavior:"smooth"

});


};








// CONSOLE MESSAGE


console.log(
"%c MARVEL AI PORTFOLIO ACTIVATED ",
"color:red;font-size:20px;font-weight:bold;"
);