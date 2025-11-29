let display = document.getElementById("display");

document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
        let value = btn.textContent;

        if(value === "C"){
            display.textContent = "0";
        }
        else if(value === "CE"){
            display.textContent = display.textContent.slice(0, -1) || "0";
        }
        else if(value === "="){
            try {
                display.textContent = eval(
                    display.textContent
                    .replace("×","*")
                    .replace("÷","/")
                );
            } catch {
                display.textContent = "Error";
            }
        }
        else if(value === "√"){
            display.textContent = Math.sqrt(eval(display.textContent));
        }
        else{
            if(display.textContent === "0") 
                display.textContent = value;
            else
                display.textContent += value;
        }
    });
});
