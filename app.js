let bulb = function(state){
    let img = document.querySelector("#myImage");
    //let btn = document.querySelector("button");
    if(state=="ON" )
    {
        img.src = "https://www.w3schools.com/js/pic_bulbon.gif";
    }
    else if(state=="OFF")
        {
        img.src = "https://www.w3schools.com/js/pic_bulboff.gif";
    }
};

document.querySelector("#on").addEventListener("click", function(){
    bulb("ON");
});
document.querySelector("#off").addEventListener("click", function(){
    bulb("OFF");
});
