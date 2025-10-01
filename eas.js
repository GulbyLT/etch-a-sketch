const divOfDivs = document.getElementById("divOfDivs");
const smallDivs = document.getElementById("smallDivs");

for (row = 0; row < 16; row++) {
    divOfDivs.appendChild(smallDivs.cloneNode(true));
        for (col = 0; col < 16; col++) {
            divOfDivs.appendChild(smallDivs.cloneNode(true));
        }

}


