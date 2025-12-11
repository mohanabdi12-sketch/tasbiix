const counter = document.querySelector("#counter")
const btnIncr = document.querySelector("#btnIncr")
const btnDecr = document.querySelector("#btnDecr")
const btnReset = document.querySelector("#btnReset")
// console.log(counter, btnIncr, btnDecr, btnReset)


const moji10= document.querySelector("#imoj_10")
const moji20= document.querySelector("#imoj_20")
const moji30= document.querySelector("#imoj_30")
const moji40= document.querySelector("#imoj_40")
const moj50= document.querySelector("#imoj_50")
const moji100= document.querySelector("#imoj_100")


let currentValue = 0

btnIncr.addEventListener("click", () => {
    currentValue++
    counter.innerHTML = currentValue

    imoj_10.style.display = "none"
    imoj_20.style.display = "none"
    imoj_30.style.display = "none"
    imoj_40.style.display = "none"
    imoj_50.style.display = "none"
    imoj_100.style.display = "none"


    if(currentValue === 10){
        counter.style.color = "red"
        imoj_10.style.display = "block"
           
    }
    else if(currentValue === 20){
        counter.style.color = "red"
        imoj_20.style.display = "block"
    }
    else if(currentValue === 30){
        counter.style.color = "red"
        imoj_30.style.display = "block"
    }
    else if(currentValue === 40){
        counter.style.color = "red"
        imoj_40.style.display = "block"
    }
    else if(currentValue === 50){
        counter.style.color = "red"
        imoj_50.style.display = "block"
    }
    else if(currentValue === 100){
        counter.style.color = "red"
        imoj_100.style.display = "block"
    }
    else{
        counter.style.color = "black"
    }



})

btnDecr.addEventListener("click", () => {
    if(currentValue > 0){
    currentValue--
    counter.innerHTML = currentValue

    imoj_10.style.display = "none"
    imoj_20.style.display = "none"
    imoj_30.style.display = "none"
    imoj_40.style.display = "none"
    imoj_50.style.display = "none"
    imoj_100.style.display = "none"

}
if(currentValue === 10){
    counter.style.color = "red" 
     imoj_10.style.display = "block"
}
else if(currentValue === 20){
    counter.style.color = "red"
    imoj_20.style.display = "block"
}
else if(currentValue === 30){
    counter.style.color = "red"
    imoj_30.style.display = "block"
}
else if(currentValue === 40){
    counter.style.color = "red"
    imoj_40.style.display = "block"
}
else if(currentValue === 50){
    counter.style.color = "red"
    imoj_50.style.display = "block"
}
else if(currentValue === 100){
    counter.style.color = "red"
    imoj_100.style.display = "block"
}
else{
    counter.style.color = "black"
}
})


btnReset.addEventListener("click", () => {
    currentValue = 0
    counter.innerHTML = currentValue
    counter.style.color = "black"

    imoj_10.style.display = "none"
    imoj_20.style.display = "none"
    imoj_30.style.display = "none"
    imoj_40.style.display = "none"
    imoj_40.style.display = "none"
    imoj_100.style.display = "none"
})