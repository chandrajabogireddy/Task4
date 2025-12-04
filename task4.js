function reversedigit() {
    const num2 = parseInt(document.getElementById('num').value);
    console.log(num2);
    let num1=num2;
    let result = 0;
    if (isNaN(num1)){
        result="Invalid number,enter again";
    }
    else{
    while(num1!=0){
        result=(result*10)+(num1%10);
        num1= Math.floor(num1/10);
    }
}
console.log(result);
   document.getElementById('result').textContent = `Reversed Digit: ${result}`;
   
}