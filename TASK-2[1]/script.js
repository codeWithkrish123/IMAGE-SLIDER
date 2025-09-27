let next = document.querySelector('.next')
let prev = document.querySelector('.prev')


// ismein ye nxt img ke liye lagaya hai jaha function apna kese work ker raha hai ki items ek varibale ke andar store ker raha hai .item class ko  and uske baadbrowser document pe slide class ke andar append ker raha hai item of indexing [0];
next.addEventListener('click', function(){
    let items = document.querySelectorAll('.item')
    document.querySelector('.slide').appendChild(items[0])
})

prev.addEventListener('click', function(){
    let items = document.querySelectorAll('.item')

    //prepend(items[items.length - 1]) ka matlab hai →
    //"Array ka last item uthao, aur usko parent ke starting me insert kar do."
    //Ye trick zyada tar carousel/slider banate waqt use hoti hai, taaki jab tum left side slide karte ho toh last element automatically start me aa jaye (infinite loop jaisa effect).
    document.querySelector('.slide').prepend(items[items.length - 1]) // here the length of items = 6
})


const countDisplay = document.getElementById("count-display");
const prevButton = document.getElementById("prev-button");
const nextButton = document.getElementById("next-button");



// here is logic of image are continuously infinite times working;
let count = 0;

function updateCount() {
    countDisplay.textContent = count;
}


prevButton.addEventListener("click", function() {
    // Decrement the count and update the display
    count--;
    updateCount();
});

nextButton.addEventListener("click", function() {
    // Increment the count and update the display
    count++;
    updateCount();
});
