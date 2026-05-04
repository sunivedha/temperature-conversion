let temp;

document.getElementById("submit").onclick = function(){
    if(document.getElementById("toF").checked){
        temp = Number(document.getElementById("input").value);
        document.getElementById("result").textContent = temp*9/5+32 + "°F";
    }
    else if(document.getElementById("toC").checked){
        temp = Number(document.getElementById("input").value);
        document.getElementById("result").textContent = (temp-32)*(5/9) + "°C"
    }
    else{
        document.getElementById("result").textContent = invalid
    }
}