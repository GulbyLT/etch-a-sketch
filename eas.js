const divOfDivs = document.getElementById("divOfDivs");


for (let i = 0; i < 16 * 16; i++){
    const cell = document.createElement("div");
    cell.classList.add("smallDivs");
    divOfDivs.appendChild(cell);

    cell.addEventListener("mouseover", () => {
        cell.style = "background-color: black";
    });
}


