
let userInput = document.getElementById("surname");
let font = document.getElementById("font");
let color = document.getElementById("color");
let fontSize = document.getElementById("font-size");
let sequential = document.getElementById("sequential");
let random = document.getElementById("random");
let reverse = document.getElementById("reverse");
let output = document.getElementById("output");
let isclicked= false;

document.getElementById("blend-btn").addEventListener("click", function(){
    let splitSurname = userInput.value.split("")
    output.textContent = "";
    if(isclicked){
        userInput.value="";
        output.innerHTML="";
    }
    if(reverse.checked){
        splitSurname = splitSurname.reverse();
    }
    console.log(splitSurname)
    if (sequential.checked || reverse.checked) {

        for (let i = 0; i < splitSurname.length; i++) {

            let span = document.createElement("span");
            span.textContent = splitSurname[i];

            span.style.position = "absolute";
            span.style.left = (15 * (i + 1)) + "px";
            span.style.top = (15 * (i + 1)) + "px";

            span.style.fontFamily = font.value;
            span.style.color = color.value;
            span.style.fontSize = fontSize.value + "px";

            output.appendChild(span);
        }
    }

    else if (random.checked) {

        for (let i = 0; i < splitSurname.length; i++) {

            let span = document.createElement("span");
            span.textContent = splitSurname[i];

            span.style.position = "absolute";
            span.style.left = Math.floor(Math.random() * 300) + "px";
            span.style.top = Math.floor(Math.random() * 100) + "px";
            
            span.style.fontFamily = font.value;
            span.style.color = color.value;
            span.style.fontSize = fontSize.value + "px";

            output.appendChild(span);
        }
    }
    document.getElementById("boxSize").addEventListener("input", function(){
        let width = document.getElementById("boxSize").value;

        output.style.width = width + "px";

        output.style.height = (width / 3) + "px"
    })
    isclicked=true
})