
let opnbtn = document.querySelector('.menu_open');
let bar = document.querySelector('.side-sec');
let clsebtn = document.querySelector('.close')

opnbtn.addEventListener("click", function(){
    bar.classList.add('active');
    opnbtn.classList.add('active');
});

clsebtn.addEventListener("click",function(){
    bar.classList.remove('active')
})