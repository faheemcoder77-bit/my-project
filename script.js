const buttonvalues=[
    "AC", "+/-" , "%" ,"÷" ,
    "7" , "8" , "9" ,"×",
    "4" ,"5" ,"6" ,"-" 
    ,"1" ,"2" ,"3" ,"+",
    "0", "."  ,"="];
    const rightsymbol = ["÷", "×","-","+", "="];
    const topsymbol = ["AC", "+/-", "%"];

    for (let i = 0; i < buttonvalues.length; i++) {
        let value = buttonvalues[i];
        let button = document.createElement("button")
        button.innerHTML = value;
        const display = document.getElementById("display")

        //A+b,A*b,A/bA-b  
        let a = 0;
        let operater = null;
        let b = null;

        function clearAll(){
            let a = 0;
        let operater = null;
        let b = null;

        }

        if (value == "0") {
            button.style.width = "200px"
            button.style.gridColumn = "span 2"
            
        }


        if (rightsymbol.includes(value)) {
            button.style.backgroundColor = "#ff9500"
            
        }
        else if (topsymbol.includes(value)) {
            button.style.backgroundColor = "#D4D4D2" 
            button.style.color = "#1c1c1c"          
        }

        button.addEventListener("click",function(){
            if (rightsymbol.includes(value)) {
                if (value == "=") {
                    if (A != null ) {
                        B = display.value;
                        let numA = Number(A);
                        let numB = Number(B);
                        if (operater == "÷") {
                            display.value = numA/numB;
                            
                        }
                        else if (operater == "×") {
                            display.value = numA*numB;
                            
                        }
                        else if (operater == "-") {
                            display.value = numA-numB;
                            
                        }
                        else if (operater == "+") {
                            display.value = numA+numB;
                            
                        }
                        clearAll();
                    }
                }
                else {
                    operater = value;
                    A = display.value;
                    display.value = "";
                }
            }
            else if (topsymbol.includes(value)) {
                if (value == "AC") {
                    clearAll();
                    display.value = "";
                    
                }
                else if (value == "+/-") {
                    if (display.value != "" && display.value !="0") {
                        if (display.value[0]== "-") {
                            display.value = display.value.slice(1);
                            
                        }
                        else{
                            display.value = "-" + display.value;
                        }
                    }
                    
                }
                else if (value == "%") {
                    display.value = Number(display.value)/100;
                    
                }
                
            }
            else{//...
                    if (value == ".") {
                        if (display.value != "" && !display.value.includes(value)) {
                            display.value = value;
                        }
                        
                    }
                    else if (display.value == "0") {
                        display.value = value;
                    }

                    else{
                        display.value += value;
                    }
            }
        })

        //add button to calculater
        document.getElementById("button").appendChild(button);
        
    } 