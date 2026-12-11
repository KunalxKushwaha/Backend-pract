
document.addEventListener("DOMContentLoaded", () => {

    // Character Counter
    const detailsInput = document.getElementById("details");
    const charCount = document.getElementById("charCount");

    if (detailsInput && charCount) {

        detailsInput.addEventListener("input", () => {

            const currentLength = detailsInput.value.length;

            charCount.textContent = `${currentLength} / 500`;

            charCount.classList.toggle("text-red-400", currentLength >= 450);
            charCount.classList.toggle("text-zinc-500", currentLength < 450);

        });

    }


    // Search Tasks
    const searchInput = document.getElementById("searchInput");
    const noteCards = document.querySelectorAll(".note-card");
    const searchEmpty = document.getElementById("searchEmpty");

    if (searchInput) {

        searchInput.addEventListener("input", () => {

            const searchTerm = searchInput.value.toLowerCase().trim();

            let visibleCards = 0;

            noteCards.forEach((card) => {

                const title = card.querySelector("h3").textContent.toLowerCase();
                const details = card.querySelector("p").textContent.toLowerCase();

                const matches =
                    title.includes(searchTerm) ||
                    details.includes(searchTerm);

                card.hidden = !matches;

                if (matches) {
                    visibleCards++;
                }

            });


            // Show message if no matching tasks exist
            if (searchEmpty) {

                searchEmpty.hidden =
                    searchTerm === "" || visibleCards > 0 || noteCards.length === 0;

            }

        });

    }


    // Delete Confirmation
    const deleteForms = document.querySelectorAll(".delete-form");

    deleteForms.forEach((form) => {

        form.addEventListener("submit", (event) => {

            const confirmed = confirm("Are you sure you want to delete this task?");

            if (!confirmed) {
                event.preventDefault();
            }

        });

    });

});
