let cartItems = [];
let totalPrice = 0;
let cartCount = 0;

const cartButtons = document.querySelectorAll(".cart");
const cartCounter = document.querySelector(".cart-count");

const favoriteSection = document.getElementById("favorite");
const favButtons = document.querySelectorAll(".fav");

cartButtons.forEach(button => {
    button.addEventListener("click", () => {

        cartCount++;
        cartCounter.textContent = cartCount;

        button.textContent = "Added ✓";
        button.disabled = true;

        setTimeout(() => {
            button.textContent = "Add Cart";
            button.disabled = false;
        }, 2000);

    });
});



//===================================================================================================================================


favButtons.forEach(button => {

    button.addEventListener("click", () => {

        const card = button.closest(".card");
        const foodName = card.querySelector("h2").textContent;

        if (button.textContent === "🔖") {

            // change icon
            button.textContent = "Remove";


            // clone card
            const clonedCard = card.cloneNode(true);

            // identify card
            clonedCard.setAttribute("data-food", foodName);

            // remove buttons from favorite copy
            const buttons = clonedCard.querySelector(".buttons");

            if (buttons) {

                buttons.innerHTML = "";

                const removeBtn = document.createElement("button");
                removeBtn.textContent = "Remove";
                removeBtn.classList.add("remove-btn");


                removeBtn.addEventListener("click", () => {

                    clonedCard.remove();

                    // change original favorite icon back
                    button.textContent = "🔖";
                });

                buttons.appendChild(removeBtn);
            }
            favoriteSection.appendChild(clonedCard);

        } else {

            // change icon back
            button.textContent = "🔖";

            // remove from favorite section
            const favCard = favoriteSection.querySelector(
                `[data-food="${foodName}"]`
            );

            if (favCard) {
                favCard.remove();
            }
        }

    });

});



//=====================================================================================================================

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", () => {

    const value = searchInput.value.toLowerCase();

    document.querySelectorAll(".card").forEach(card => {

        const name = card.querySelector("h2").textContent.toLowerCase();
        const desc = card.querySelector("p").textContent.toLowerCase();

        if (name.includes(value) || desc.includes(value)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});
