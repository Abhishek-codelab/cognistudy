// ===============================
// NOTES VAULT JS
// ===============================

// ALL NOTE CARDS
const noteCards = document.querySelectorAll(".note-card");

// FILTER BUTTONS
const filterButtons = document.querySelectorAll(".filter-btn");

// SEARCH INPUT
const searchInput = document.getElementById("searchInput");

// OPEN BUTTONS
const openButtons = document.querySelectorAll(".open-btn");

// UPLOAD
const uploadBtn = document.getElementById("uploadBtn");
const fileInput = document.getElementById("fileInput");

// AI BUTTON
const aiMindmapBtn = document.getElementById("aiMindmapBtn");

// STATS
const totalNotes = document.getElementById("totalNotes");
const totalSubjects = document.getElementById("totalSubjects");
const totalPdf = document.getElementById("totalPdf");

// ===============================
// REAL STATS
// ===============================

function updateStats() {

    // TOTAL NOTES
    totalNotes.innerText = noteCards.length;

    // TOTAL PDF
    let pdfCount = 0;

    noteCards.forEach(card => {
        if (card.dataset.category === "pdf") {
            pdfCount++;
        }
    });

    totalPdf.innerText = pdfCount;

    // TOTAL SUBJECTS
    const subjects = new Set();

    noteCards.forEach(card => {

        const tags = card.querySelectorAll(".tag");

        tags.forEach(tag => {
            subjects.add(tag.innerText);
        });

    });

    totalSubjects.innerText = subjects.size;

}

updateStats();

// ===============================
// FILTER SYSTEM
// ===============================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // REMOVE ACTIVE
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // ADD ACTIVE
        button.classList.add("active");

        const filter = button.dataset.filter;

        noteCards.forEach(card => {

            if (filter === "all") {

                card.style.display = "block";

            } else {

                if (card.dataset.category === filter) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }

            }

        });

    });

});

// ===============================
// SEARCH SYSTEM
// ===============================

searchInput.addEventListener("keyup", () => {

    const value = searchInput.value.toLowerCase();

    noteCards.forEach(card => {

        const title = card.querySelector("h2").innerText.toLowerCase();

        const description =
            card.querySelector("p").innerText.toLowerCase();

        if (
            title.includes(value) ||
            description.includes(value)
        ) {

            card.style.display = "block";

        } else {

            card.style.display = "none";

        }

    });

});

// ===============================
// OPEN NOTE BUTTON
// ===============================

openButtons.forEach(button => {

    button.addEventListener("click", () => {

        const noteName =
            button.closest(".note-card")
            .querySelector("h2")
            .innerText;

        // DEMO LINKS
        if (noteName.includes("DSA")) {

            window.open(
                "https://www.geeksforgeeks.org/data-structures/",
                "_blank"
            );

        }

        else if (noteName.includes("Physics")) {

            window.open(
                "https://physics.info/formulas/",
                "_blank"
            );

        }

        else {

            window.open(
                "https://chat.openai.com/",
                "_blank"
            );

        }

    });

});

// ===============================
// UPLOAD NOTES
// ===============================

uploadBtn.addEventListener("click", () => {

    fileInput.click();

});

fileInput.addEventListener("change", () => {

    if (fileInput.files.length > 0) {

        const file = fileInput.files[0];

        alert(`${file.name} uploaded successfully 🚀`);

    }

});

// ===============================
// AI MINDMAP
// ===============================

aiMindmapBtn.addEventListener("click", () => {

    window.open(
        "https://www.mindmeister.com/",
        "_blank"
    );

});

// ===============================
// HOVER EFFECT
// ===============================

noteCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-8px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});