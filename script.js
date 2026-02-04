// Task 1:

let para = document.getElementById("para");
let t1AddBtn = document.getElementById("t1AddBtn");
t1AddBtn.addEventListener("click" , ()=>{
    para.classList.add("highlight");
})

// task 2
let t2RemoveBtn = document.getElementById("t2RemoveBtn");
t2RemoveBtn.addEventListener("click",()=>{
    para.classList.remove("highlight");
})

//task 3

let t3ToggleBtn = document.getElementById("t3ToggleBtn");
t3ToggleBtn.addEventListener("click",()=>{
    para.classList.toggle("highlight");
})



let t4CheckBtn = document.getElementById("t4CheckBtn");
t4CheckBtn.addEventListener("click",()=>{
    alert(
        para.classList.contains("highlight") ?
        "Hightlight Exists." :
        "Highlight doesn't exist."
    );
})

// task 5
let t5StateBtn = document.getElementById("t5StateBtn");
t5StateBtn.addEventListener("click",function (){
    this.classList.toggle("active-btn");
})

//task 6
let t6DarkBtn = document.getElementById("darkBtn");
t6DarkBtn.addEventListener("click" , ()=>{
    document.body.classList.toggle("dark_mode")
    
})
