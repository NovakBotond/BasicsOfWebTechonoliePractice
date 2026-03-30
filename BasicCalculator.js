// Basic Calculator

const prompt = require("prompt-sync")();

var a = 0;
var b = 0;

console.log("This is a basic Calculator (+,-,*,/)");


function CheckOperation(){
    for(var i=0; i<1; i++){
        console.log("Choose from the following operations, press the given number to continue: +(1), -(2), *(3), /(4): ");
        var operationNumber = prompt("Type the Operation Number:");
        var ConvOpNumber = Number(operationNumber);
        if(ConvOpNumber < 1 || ConvOpNumber > 4){
            i--;
            console.log("The given number is incorrect, choose one from above!");
        }
}
      return ConvOpNumber;
}

function OperationDecider(){
var endNumber;
var operation;
operation = CheckOperation();
        if(operation == 1){
            endNumber = OperationAdd();
        }
        else if(operation == 2){
            endNumber = OperationSubtract();
        }
        else if(operation == 3){
            endNumber = OperationMultiply();
        }
        else if(operation == 4){
            endNumber = OperationDevide();
        }
    return endNumber;

}

let store;

function addParameters(){
    a = prompt("Give the first number!");
    b = prompt("Give the second number!");

    return store = {a, b};
}
addParameters();


function OperationAdd(){

    return a+b;    
}

function OperationSubtract(){
    return a-b;
}

function OperationMultiply(){
    return a*b;
}

function OperationDevide(){
    return a/b;
}

function FinalNumber(){
    console.log("Your final number is: ", OperationDecider());
}
FinalNumber();



