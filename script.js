// Recipe data with local image paths
const recipes = {
    1: {
        name: "Kacchi Biryani",
        image: "images/biryani.jpg",
        description: "Aromatic rice and marinated meat cooked together in a sealed pot, creating a flavorful masterpiece.",
        ingredients: [
            "2 cups Basmati rice",
            "1 kg mutton or chicken",
            "1 cup yogurt",
            "2 large onions, sliced",
            "4 tbsp biryani masala",
            "1 tsp turmeric powder",
            "2 tsp red chili powder",
            "1 tbsp ginger-garlic paste",
            "4-5 green chilies",
            "1/2 cup mint leaves",
            "1/2 cup coriander leaves",
            "4 tbsp ghee",
            "1/2 cup milk",
            "A pinch of saffron",
            "Salt to taste"
        ],
        instructions: [
            "Wash and soak basmati rice for 30 minutes.",
            "Marinate the meat with yogurt, half of the biryani masala, turmeric, red chili powder, ginger-garlic paste, and salt. Let it sit for at least 2 hours.",
            "Heat ghee in a large pot and fry the sliced onions until golden brown. Remove half for garnishing.",
            "Layer the marinated meat at the bottom of the pot.",
            "Drain the rice and layer it over the meat.",
            "Sprinkle the remaining biryani masala, mint leaves, coriander leaves, and green chilies.",
            "Dissolve saffron in warm milk and pour over the rice.",
            "Cover the pot with a tight lid and cook on low heat for 40-45 minutes.",
            "Let it rest for 10 minutes before serving. Garnish with fried onions."
        ]
    },
    2: {
        name: "Shorshe Ilish",
        image: "images/shorshe-ilish.jpg",
        description: "Hilsa fish marinated in a pungent mustard paste and steamed to perfection.",
        ingredients: [
            "4 pieces of Hilsa fish",
            "4 tbsp mustard seeds",
            "2 tbsp mustard oil",
            "2-3 green chilies",
            "1 tsp turmeric powder",
            "1/2 tsp red chili powder",
            "Salt to taste"
        ],
        instructions: [
            "Soak mustard seeds in warm water for 30 minutes, then grind into a smooth paste.",
            "Marinate the fish pieces with turmeric powder, salt, and half of the mustard paste.",
            "Heat mustard oil in a pan until it smokes, then reduce heat.",
            "Add the remaining mustard paste, green chilies, and red chili powder. Cook for 2 minutes.",
            "Gently place the marinated fish pieces in the pan.",
            "Add 1/2 cup of water, cover, and simmer for 10-15 minutes.",
            "Serve hot with steamed rice."
        ]
    },
    3: {
        name: "Morog Polao",
        image: "images/morog-polao.jpg",
        description: "Fragrant rice cooked with spiced chicken, raisins, and nuts - a festive specialty.",
        ingredients: [
            "2 cups Basmati rice",
            "1 whole chicken, cut into pieces",
            "2 large onions, sliced",
            "1/2 cup yogurt",
            "1/4 cup raisins",
            "1/4 cup cashew nuts",
            "2 bay leaves",
            "4-5 green cardamoms",
            "4-5 cloves",
            "1 inch cinnamon stick",
            "1 tbsp ginger-garlic paste",
            "1 tsp turmeric powder",
            "1 tsp garam masala powder",
            "4 tbsp ghee",
            "Salt to taste"
        ],
        instructions: [
            "Wash and soak basmati rice for 30 minutes.",
            "Marinate chicken with yogurt, ginger-garlic paste, turmeric, and salt for 1 hour.",
            "Heat ghee in a large pot, add whole spices and bay leaves.",
            "Add sliced onions and fry until golden brown.",
            "Add marinated chicken and cook for 10 minutes.",
            "Drain rice and add to the pot along with 4 cups of water.",
            "Add raisins, cashew nuts, and garam masala.",
            "Cook covered on low heat until rice is done and water is absorbed.",
            "Let it rest for 10 minutes before serving."
        ]
    },
    4: {
        name: "Mughlai Paratha",
        image: "images/mughlai-paratha.jpg",
        description: "Flaky, layered flatbread stuffed with spiced minced meat and eggs.",
        ingredients: [
            "For dough: 2 cups all-purpose flour, 1/2 tsp salt, water as needed",
            "For filling: 250g minced meat (chicken or beef), 1 onion (finely chopped), 2 eggs, 1 tsp ginger-garlic paste, 1/2 tsp turmeric powder, 1 tsp red chili powder, 1 tsp garam masala, 2 tbsp oil, salt to taste",
            "Oil for frying"
        ],
        instructions: [
            "Knead a soft dough with flour, salt and water. Cover and let it rest for 30 minutes.",
            "Heat oil in a pan, add chopped onions and sauté until golden.",
            "Add ginger-garlic paste and minced meat. Cook until meat is done.",
            "Add spices and cook for another 5 minutes. Let it cool.",
            "Divide dough into equal portions. Roll out one portion into a circle.",
            "Place 2-3 tbsp of filling in the center, crack an egg over it.",
            "Gather the edges and seal properly to form a ball.",
            "Gently roll out again into a circle, being careful not to tear.",
            "Heat a tawa or griddle, cook the paratha with oil until golden brown on both sides.",
            "Serve hot with curry or chutney."
        ]
    },
    5: {
        name: "Beef Tehari",
        image: "images/beef-tehari.jpg",
        description: "Spiced rice dish cooked with tender beef, a popular choice for special occasions.",
        ingredients: [
            "2 cups Basmati rice",
            "500g beef, cut into cubes",
            "2 large onions, sliced",
            "2 tomatoes, chopped",
            "1 tbsp ginger paste",
            "1 tbsp garlic paste",
            "2-3 green chilies",
            "1/2 cup yogurt",
            "2 tbsp tehari masala",
            "1 tsp turmeric powder",
            "4 tbsp mustard oil",
            "Salt to taste",
            "Whole spices: 2 bay leaves, 4 green cardamoms, 4 cloves, 1 inch cinnamon stick"
        ],
        instructions: [
            "Wash and soak rice for 30 minutes.",
            "Marinate beef with yogurt, half of the tehari masala, turmeric, and salt for 1 hour.",
            "Heat mustard oil in a large pot, add whole spices.",
            "Add sliced onions and fry until golden brown.",
            "Add ginger-garlic paste and chopped tomatoes. Cook until tomatoes are soft.",
            "Add marinated beef and cook for 15-20 minutes until tender.",
            "Drain rice and add to the pot along with 4 cups of water.",
            "Add remaining tehari masala and green chilies.",
            "Cook covered on low heat until rice is done and water is absorbed.",
            "Let it rest for 10 minutes before serving."
        ]
    },
    6: {
        name: "Mishti Doi",
        image: "images/mishti-doi.jpg",
        description: "Sweetened yogurt set in earthen pots, a traditional Bengali dessert.",
        ingredients: [
            "1 liter full cream milk",
            "2 tbsp yogurt (as starter)",
            "1 cup jaggery or brown sugar",
            "1/4 tsp cardamom powder"
        ],
        instructions: [
            "Boil milk in a heavy-bottomed pan until it reduces to about 3/4 of its original quantity.",
            "Add jaggery or brown sugar and stir until completely dissolved.",
            "Let the milk cool down to lukewarm temperature.",
            "Add cardamom powder and mix well.",
            "Add yogurt starter and whisk gently.",
            "Pour the mixture into earthen pots or any container.",
            "Cover and keep in a warm place for 6-8 hours to set.",
            "Once set, refrigerate for at least 2 hours before serving."
        ]
    }
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // View Recipe Button Click Handler
    const viewRecipeButtons = document.querySelectorAll('.view-recipe');
    const recipeDetailsContainer = document.getElementById('recipe-details-container');
    
    viewRecipeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const recipeId = this.getAttribute('data-recipe');
            displayRecipe(recipeId);
            
            // Scroll to recipe details
            recipeDetailsContainer.scrollIntoView({ behavior: 'smooth' });
        });
    });
    
    // Hoober Button Functionality
    const hooberBtn = document.getElementById('hooberBtn');
    
    // Show/hide hoober button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            hooberBtn.classList.add('visible');
        } else {
            hooberBtn.classList.remove('visible');
        }
    });
    
    // Scroll to top when hoober button is clicked
    hooberBtn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// Function to display recipe details
function displayRecipe(recipeId) {
    const recipe = recipes[recipeId];
    const recipeDetailsContainer = document.getElementById('recipe-details-container');
    
    if (!recipe) return;
    
    const recipeHTML = `
        <div class="recipe-detail">
            <h2>${recipe.name}</h2>
            <div class="recipe-detail-img">
                <span>${recipe.name}</span>
            </div>
            <p>${recipe.description}</p>
            
            <div class="ingredients">
                <h3>Ingredients</h3>
                <ul>
                    ${recipe.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}
                </ul>
            </div>
            
            <div class="instructions">
                <h3>Instructions</h3>
                <ol>
                    ${recipe.instructions.map(instruction => `<li>${instruction}</li>`).join('')}
                </ol>
            </div>
            
            <button class="btn" onclick="closeRecipe()">Close Recipe</button>
        </div>
    `;
    
    recipeDetailsContainer.innerHTML = recipeHTML;
}

// Function to close recipe details
function closeRecipe() {
    const recipeDetailsContainer = document.getElementById('recipe-details-container');
    recipeDetailsContainer.innerHTML = '';
}