function appendnumber(value)
{
    document.getElementById("display").value+=value;
}

function calculate()
{
    let input=document.getElementById("display").value;
    document.getElementById("display").value=eval(input);
}

function backspace()
{
    let display=document.getElementById("display");
    display.value=display.value.slice(0,-1);
}

function allclear()
{
    document.getElementById("display").value="";
   
}


