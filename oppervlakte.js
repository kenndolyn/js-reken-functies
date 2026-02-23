// opdracht 3
 function berekenOppervlakte() {
            const a = parseFloat(document.getElementById("a").value);
            const b = parseFloat(document.getElementById("b").value);
            const c = parseFloat(document.getElementById("c").value);

            // validatie
            if (a <= 0 || b <= 0 || c <= 0 || isNaN(a) || isNaN(b) || isNaN(c)) {
                document.getElementById("resultaat").innerText =
                    "Vul geldige waarden groter dan 0 in.";
                return;
            }

            const s = (a + b + c) / 2;

            // formule
            const oppervlakte = Math.sqrt(s * (s - a) * (s - b) * (s - c));

            if (isNaN(oppervlakte)) {
                document.getElementById("resultaat").innerText =
                    "Deze zijden vormen geen geldige driehoek.";
            } else {
                document.getElementById("resultaat").innerText =
                    "De oppervlakte van de driehoek is: " + oppervlakte.toFixed(2);
            }
        }
