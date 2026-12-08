
const searchInput = document.getElementById("searchInput");

const recipes = document.querySelectorAll(".recipe-item");

if (searchInput) {

    searchInput.addEventListener("input", function () {

        const searchValue = searchInput.value.toLowerCase();

        recipes.forEach(function (recipe) {

            const recipeName = recipe.getAttribute("data-name");

            if (recipeName.includes(searchValue)) {
                recipe.style.display = "";
            } else {
                recipe.style.display = "none";
            }

        });

    });

}

// Bouton afficher toutes les recettes
const resetButton = document.getElementById("resetSearch");

if (resetButton && searchInput) {

    resetButton.addEventListener("click", function () {

        searchInput.value = "";

        recipes.forEach(function (recipe) {
            recipe.style.display = "";
        });

    });

}

// Bouton vérifier les ingrédients
const checkButton = document.getElementById("checkIngredients");

if (checkButton) {

    checkButton.addEventListener("click", function () {

        const ingredients = document.querySelectorAll(
            ".ingredients-list input[type='checkbox']"
        );

        let count = 0;

        ingredients.forEach(function (ingredient) {

            if (ingredient.checked) {
                count++;
            }

        });

        document.getElementById("ingredientCount").textContent =
            count + " ingrédients préparés sur " + ingredients.length;

    });

}
// Filtrer les recettes par catégorie

const categoryCards = document.querySelectorAll(".category-card");

categoryCards.forEach(function(category) {

    category.addEventListener("click", function() {

        const selectedCategory = category.getAttribute("data-category");

        const recipes = document.querySelectorAll(".recipe-item");

        recipes.forEach(function(recipe) {

            const recipeCategory = recipe.getAttribute("data-category");

            if (recipeCategory === selectedCategory) {
                recipe.style.display = "";
            } else {
                recipe.style.display = "none";
            }

        });

    });

});