// opdracht 2
function berekenTafel() {
    const getal = document.getElementById("getal").value;
    const output = document.getElementById("output");

    if (getal === "") {
        output.innerHTML = "Voer een getal in.";
        return;
    }

    let tableHTML = "<table border='1' cellpadding='8'>";

    for (let i = 1; i <= 10; i++) {
        tableHTML += `
            <tr>
                <td>${i}</td>
                <td>${getal}</td>
                <td>${getal * i}</td>
            </tr>
        `;
    }

    tableHTML += "</table>";

    output.innerHTML = tableHTML;
}
