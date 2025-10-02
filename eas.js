const divOfDivs = document.getElementById("divOfDivs");
const sizeButton = document.getElementById("sizeButton");
let gridSide = 16;

sizeButton.addEventListener("click", () => {
    let userInput = prompt("Enter a number between 1 and 100");
    if (userInput < 1 || userInput > 100) {
        alert("Invalid input. Please enter a number between 1 and 100.");
        return;
    } else {
        gridSide = userInput;
        divOfDivs.innerHTML = "";
        generateGrid(gridSide);
    };
});




function generateGrid (gridSide) {
    for (let i = 0; i < gridSide * gridSide; i++){
    const cell = document.createElement("div");
    cell.classList.add("smallDivs");
    divOfDivs.appendChild(cell);
    cell.style.cssText = `
    flex: 0 0 calc(100% / ${gridSide});
    aspect-ratio: 1 / 1;
    border: 1px solid black;
    background-color: gray;
    box-sizing: border-box;
    `
    

    cell.addEventListener("mouseover", () => {
        let r = Math.floor(Math.random() * 256);
        let g = Math.floor(Math.random() * 256);
        let b = Math.floor(Math.random() * 256);
        cell.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    });
}
};

generateGrid(gridSide);