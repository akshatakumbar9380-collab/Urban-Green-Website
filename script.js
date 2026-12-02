
/* =========================
   MOBILE NAVIGATION
========================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a navigation link
document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});


/* =========================
   URBAN GREENING PLANNER
========================= */

const planButton = document.getElementById("planButton");
const planResult = document.getElementById("planResult");

const greeningIdeas = {
    rooftop: {
        shade: [
            "Consider suitable container plants that provide some shade.",
            "Explore a lightweight pergola with climbing plants, subject to professional approval.",
            "Check the building's load capacity before adding any rooftop garden."
        ],
        flowers: [
            "Explore flowering plants in suitable containers.",
            "Choose species that suit your local climate.",
            "Arrange containers where they receive suitable sunlight."
        ],
        biodiversity: [
            "Choose locally native flowering plants where suitable.",
            "Include a variety of flowering periods to support pollinators.",
            "Avoid pesticides that can harm beneficial insects."
        ],
        food: [
            "Try growing herbs in suitable containers.",
            "Consider small vegetables that suit your climate.",
            "Check water availability and rooftop suitability first."
        ],
        heat: [
            "Explore a rooftop garden with suitable vegetation.",
            "Consider shade structures with climbing plants.",
            "Get professional advice about rooftop load and waterproofing."
        ]
    },

    balcony: {
        shade: [
            "Try suitable climbing plants with a safe support structure.",
            "Arrange plants to provide shade without blocking access.",
            "Check that containers are secure."
        ],
        flowers: [
            "Grow flowering plants in containers.",
            "Choose plants suited to your balcony's sunlight.",
            "Use suitable pots with drainage."
        ],
        biodiversity: [
            "Grow flowering plants that attract local pollinators.",
            "Choose a variety of locally suitable plants.",
            "Avoid harmful pesticides."
        ],
        food: [
            "Try growing herbs such as mint or basil.",
            "Explore small vegetables in suitable containers.",
            "Check sunlight and watering requirements."
        ],
        heat: [
            "Add suitable plants to create a greener balcony.",
            "Use climbing plants where safe and permitted.",
            "Keep drainage and ventilation clear."
        ]
    },

    roadside: {
        shade: [
            "Explore suitable native shade trees.",
            "Choose trees with roots and canopies appropriate for the road.",
            "Keep pedestrian paths, signs and visibility clear."
        ],
        flowers: [
            "Consider suitable flowering shrubs in designated planting areas.",
            "Choose plants that can tolerate local roadside conditions.",
            "Keep plants away from road visibility areas."
        ],
        biodiversity: [
            "Use a mix of locally native species where suitable.",
            "Create connected green planting areas where possible.",
            "Avoid invasive plant species."
        ],
        food: [
            "Explore community food gardens away from traffic pollution.",
            "Check local rules and soil quality before growing edible plants.",
            "Consider safer community growing spaces."
        ],
        heat: [
            "Explore tree planting in suitable roadside spaces.",
            "Protect existing mature trees.",
            "Use vegetation that does not obstruct public movement."
        ]
    },

    park: {
        shade: [
            "Plant suitable shade trees in planned locations.",
            "Protect existing mature trees.",
            "Create shaded seating areas."
        ],
        flowers: [
            "Create flower beds using locally suitable species.",
            "Plan seasonal flowering areas.",
            "Include plants that support pollinators."
        ],
        biodiversity: [
            "Include a variety of native plants.",
            "Create habitat-friendly planting zones.",
            "Protect existing natural vegetation."
        ],
        food: [
            "Consider a designated community garden.",
            "Grow suitable vegetables and herbs with community participation.",
            "Arrange regular care and watering."
        ],
        heat: [
            "Increase tree cover in suitable open areas.",
            "Protect shaded green spaces.",
            "Add vegetation around seating and walking areas."
        ]
    },

    empty: {
        shade: [
            "Assess the site before selecting suitable shade trees.",
            "Check underground utilities and available planting space.",
            "Plan for long-term tree maintenance."
        ],
        flowers: [
            "Transform suitable areas into flowering gardens.",
            "Choose plants adapted to local conditions.",
            "Plan access and watering."
        ],
        biodiversity: [
            "Consider a native plant garden.",
            "Include different types of locally suitable vegetation.",
            "Avoid invasive species."
        ],
        food: [
            "Explore a community vegetable garden.",
            "Check soil quality and possible contamination first.",
            "Plan shared maintenance and watering."
        ],
        heat: [
            "Consider planting suitable trees.",
            "Add green spaces where possible.",
            "Protect existing vegetation."
        ]
    },

    community: {
        shade: [
            "Identify suitable locations for shared shade trees.",
            "Organise community tree-care activities.",
            "Plan watering and maintenance."
        ],
        flowers: [
            "Create shared flower beds.",
            "Invite residents to grow suitable flowering plants.",
            "Plan seasonal gardening activities."
        ],
        biodiversity: [
            "Create a native plant garden.",
            "Include flowering plants for local pollinators.",
            "Organise awareness activities about biodiversity."
        ],
        food: [
            "Start a shared vegetable garden.",
            "Divide planting and maintenance responsibilities.",
            "Use suitable composting practices."
        ],
        heat: [
            "Identify hot, exposed areas that could benefit from vegetation.",
            "Explore community tree planting.",
            "Protect existing green spaces."
        ]
    }
};

planButton.addEventListener("click", function () {
    const space = document.getElementById("spaceType").value;
    const goal = document.getElementById("goalType").value;

    const ideas = greeningIdeas[space][goal];

    planResult.replaceChildren();

    const heading = document.createElement("h3");
    heading.textContent = "🌱 Your Greening Ideas";

    const description = document.createElement("p");
    description.textContent =
        "Here are some ideas for your selected space:";

    const list = document.createElement("ul");

    ideas.forEach(function (idea) {
        const item = document.createElement("li");
        item.textContent = idea;
        list.appendChild(item);
    });

    planResult.appendChild(heading);
    planResult.appendChild(description);
    planResult.appendChild(list);
});


/* =========================
   SUGGESTION FORM
========================= */

const suggestionForm = document.getElementById("suggestionForm");
const suggestionList = document.getElementById("suggestionList");

let suggestions = [];

try {
    const savedSuggestions = localStorage.getItem("urbanGreenSuggestions");
    suggestions = savedSuggestions ? JSON.parse(savedSuggestions) : [];

    if (!Array.isArray(suggestions)) {
        suggestions = [];
    }
} catch (error) {
    suggestions = [];
}


// Display saved suggestions
function displaySuggestions() {
    suggestionList.replaceChildren();

    if (suggestions.length === 0) {
        const message = document.createElement("p");
        message.textContent = "No suggestions submitted yet. Be the first!";
        suggestionList.appendChild(message);
        return;
    }

    suggestions.forEach(function (suggestion, index) {
        const entry = document.createElement("div");
        entry.className = "suggestion-entry";

        const heading = document.createElement("h4");
        heading.textContent = suggestion.name;

        const area = document.createElement("p");
        area.textContent = "📍 Area: " + suggestion.area;

        const type = document.createElement("p");
        type.textContent = "🌿 Space: " + suggestion.type;

        const idea = document.createElement("p");
        idea.textContent = "💡 Idea: " + suggestion.idea;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function () {
            suggestions.splice(index, 1);
            saveSuggestions();
            displaySuggestions();
        });

        entry.appendChild(heading);
        entry.appendChild(area);
        entry.appendChild(type);
        entry.appendChild(idea);
        entry.appendChild(deleteButton);

        suggestionList.appendChild(entry);
    });
}


// Save suggestions in the browser
function saveSuggestions() {
    try {
        localStorage.setItem(
            "urbanGreenSuggestions",
            JSON.stringify(suggestions)
        );
    } catch (error) {
        alert("Could not save suggestions in this browser.");
    }
}


// Submit a new suggestion
suggestionForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("personName").value.trim();
    const area = document.getElementById("areaName").value.trim();
    const type = document.getElementById("suggestionType").value;
    const idea = document.getElementById("ideaText").value.trim();

    if (!name || !area || !type || !idea) {
        alert("Please fill in all the fields.");
        return;
    }

    const newSuggestion = {
        name: name,
        area: area,
        type: type,
        idea: idea
    };

    suggestions.push(newSuggestion);

    saveSuggestions();
    displaySuggestions();

    suggestionForm.reset();

    alert("Your suggestion has been submitted successfully! 🌱");
});


// Show suggestions saved from earlier visits
displaySuggestions();
