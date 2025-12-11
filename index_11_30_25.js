var changex = 100; //global variable
var changey = 100;
var x = 100;
var y = 100;
var intervalvalidID;
function start()
{
    document.getElementById("start").disabled = true;
    document.getElementById("stop").disabled = false;

    intervalvalidID = setInterval(moveImage, 1000);
}
function stop()
{
    document.getElementById("start").disabled = false;
    document.getElementById("stop").disabled = true;
    clearInterval(intervalvalidID);
}
function moveImage()
{
    var image = document.getElementById("memeImage");
    image.style.top = y + "px";
    image.style.left = x + "px";
    changey += 5;
    changex += 5;
    if (x + image.width > window.innerWidth|| x <= 0) //hit bottom or top of window
    {
        changex = -changex;
    }
    if (y + image.height > window.innerHeight || y <= 0)
    {
        changey = -changey;
    }
    x += changex;
    y += changey;
}