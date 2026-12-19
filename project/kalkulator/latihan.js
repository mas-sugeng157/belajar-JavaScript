const display = document.getElementById('display');
const appendvalue = function(object){
    display.value += object
}
const clearall = () => {
    display.value = "";
}
const deletelast = (fungsi) => {
    display.value = display.value.slice(0, -1)
}

const calculate = () => {
    try {
        display.value = eval(display.value)
    }
    catch(erorr) {
        display.value = "erorr"

        console.log(erorr.message);
    }
}