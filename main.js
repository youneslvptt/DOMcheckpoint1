const colorbox = document.getElementById("colorbox");
const changecolorbtn = document.getElementById("changecolorbtn");
function getRandomColor() { const letters = '0123456789ABCDEF'; 
    let color = '#'; for (let i = 0; i < 6; i++) 
        { color += letters[Math.floor(Math.random() * 16)]; }
     return color;
} 

changecolorbtn.addEventListener("click", () => {
    colorbox.style.backgroundColor = getRandomColor();
});
