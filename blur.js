const containerE1=document.querySelector(".container");

const btnE1= document.querySelector(".btn");

const popupE1= document.querySelector(".popup");

const closeIconE1= document.querySelector(".close-icon");

btnE1.addEventListener("click", ()=>{
    containerE1.classList.add("active");
     popupE1.classList.add("active"); 
})

closeIconE1.addEventListener("click", ()=>{
    containerE1.classList.remove("active");
    popupE1.classList.remove("active"); 
})