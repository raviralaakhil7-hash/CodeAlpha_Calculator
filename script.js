function appendValue(value){
    document.getElementById("display").value += value;
}

function clearDisplay(){
    document.getElementById("display").value = "";
}

function deleteLast(){
    let current = document.getElementById("display").value;
    document.getElementById("display").value = current.slice(0,-1);
}

function calculate(){
    try{
        let result = eval(document.getElementById("display").value);
        document.getElementById("display").value = result;
    }
    catch{
        document.getElementById("display").value = "Error";
    }
}

/* Keyboard Support */
document.addEventListener("keydown", function(event){

    if(event.key >= 0 && event.key <= 9 || event.key == "+" || event.key == "-" || event.key == "*" || event.key == "/" || event.key == "."){
        appendValue(event.key);
    }

    else if(event.key == "Enter"){
        calculate();
    }

    else if(event.key == "Backspace"){
        deleteLast();
    }

    else if(event.key == "Escape"){
        clearDisplay();
    }

});