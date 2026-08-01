function calcular(){

    let n1 = parseFloat(document.getElementById("num1").value);
    let n2 = parseFloat(document.getElementById("num2").value);

    document.getElementById("suma").innerHTML = n1 + n2;
    document.getElementById("resta").innerHTML = n1 - n2;
    document.getElementById("multiplicacion").innerHTML = n1 * n2;

    if(n2 != 0){
        document.getElementById("division").innerHTML = n1 / n2;
    }else{
        document.getElementById("division").innerHTML = "No se puede dividir entre 0";
    }}
