//225105386
let carMake=["VW","BMW","Benz","Audi","Ford","Toyota"]
let makeList=document.getElementById("make-list")
let carName=document.getElementById("car-name")
let carType=document.getElementById("car-type")
let carImage=document.getElementById("car-img")
let guessBtn=document.getElementById("guess-btn")
let correct=document.getElementById("correct")
let total=document.getElementById("total")
let correctCounter=0
let totalGueses=0
let random
let cars=[
    {carName:"golf-1",carType:"Hatchback",make:"VW",carImg:"cars/golf1.jpg"},
    {carName:"325is",carType:"Compact Executive Car",make:"BMW",carImg:"cars/325is.jpg"},
    {carName:"W123 series",carType:"Luxury",make:"Benz",carImg:"cars/w123 series.jpg"},
    {carName:"horch",carType:"Compact Executive Car",make:"Audi",carImg:"cars/horch.jpg"},
    {carName:"cabriolet",carType:"Cars",make:"Ford",carImg:"cars/cabriolet.jpg"},
    {carName:"Corolla",carType:"Compact Car",make:"Toyota",carImg:"cars/corolla.jpg"}
]

carMake.forEach(name => {
    let option=document.createElement("option")
    option.value=name;
    option.textContent=name;
    makeList.appendChild(option)
});
if(totalGueses==0){
    random=Math.floor(Math.random()*cars.length);
    carName.textContent=cars[random].carName
    carType.textContent=cars[random].carType
    carImage.src=cars[random].carImg
    carImage.style.width="220px";
    carImage.style.height="200px"
    carImage.classList.remove("hidden")
    guessBtn.classList.remove("disabled")
}

guessBtn.addEventListener("click",function(){
     guessBtn.classList.add("disabled");
    if(makeList.value==cars[random].make){
        correctCounter++
        totalGueses++
        correct.textContent=correctCounter;
        total.textContent=totalGueses;
      
    }else
    {
        totalGueses++
        total.textContent=totalGueses;
        
    }
    random=Math.floor(Math.random()*6);
    carName.textContent=cars[random].carName
    carType.textContent=cars[random].carType
    carImage.src=cars[random].carImg
    carImage.style.width="200px";
    guessBtn.classList.remove("disabled");
})

