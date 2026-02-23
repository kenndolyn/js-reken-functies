document.addEventListener("DOMContentLoaded", () => {
    class CD {
        constructor(naam, artist, rating) {
            this.naam = naam;
            this.artist = artist;
            this.rating = rating;
        }

        getStatus() {
            if (this.rating >= 8) {
                return "Top CD";
            } else if (this.rating >= 5) {
                return "Oké CD";
            } else {
                return "Afrader";
            }
        }
    }

    const cds = [];

    function renderTabel() {
        const tbody = document.getElementById("cdTabel");
        tbody.innerHTML = "";

        cds.forEach((cd, index) => {
            const row = document.createElement("tr");

            row.innerHTML = `
            <td>${cd.naam}</td>
            <td>${cd.artist}</td>
            <td>${cd.rating}</td>
            <td>${cd.getStatus()}</td>
            <td>
                <button class="btn btn-dark editBtn">Edit</button>
                <button class="btn btn-danger deleteBtn">Delete</button>
            </td>
        `;

            // Delete 
            row.querySelector(".deleteBtn").addEventListener("click", () => {
                cds.splice(index, 1);
                renderTabel();
            });

            // Edit 
            row.querySelector(".editBtn").addEventListener("click", () => {
                const nieuweRating = prompt("Nieuwe rating (0-10) voor " + cd.naam, cd.rating);
                const numRating = Number(nieuweRating);

                if (!isNaN(numRating) && numRating >= 0 && numRating <= 10) {
                    cd.rating = numRating;
                    renderTabel();
                } else {
                    alert("Ongeldige rating!");
                }
            });

            tbody.appendChild(row);
        });
    }

    // CD add
    document.getElementById("addBtn").addEventListener("click", () => {
        const naam = document.getElementById("naamInput").value.trim();
        const artist = document.getElementById("artistInput").value.trim();
        const rating = Number(document.getElementById("ratingInput").value);


        if (naam === "" || artist === "" || isNaN(rating) || rating < 0 || rating > 10) {
            alert("Ongeldige invoer. Naam en jaar mogen niet leeg zijn en rating tussen 0 en 10.");
            return;
        }


        const nieuweCD = new CD(naam, artist, rating);
        cds.push(nieuweCD);

        renderTabel();

        document.getElementById("naamInput").value = "";
        document.getElementById("artistInput").value = "";
        document.getElementById("ratingInput").value = "";

    });

    document.getElementById("sortNaamBtn").addEventListener("click", () => {
        cds.sort((a, b) => a.naam.localeCompare(b.naam));
        renderTabel();
    });

    document.getElementById("sortRatingBtn").addEventListener("click", () => {
        cds.sort((a, b) => b.rating - a.rating);
        renderTabel();
    });

    document.getElementById("sortRatingBtn2").addEventListener("click", () => {
        cds.sort((a, b) => a.rating - b.rating);
        renderTabel();
    });

});