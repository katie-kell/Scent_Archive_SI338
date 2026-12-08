// connecting javascript to html //
const fragranceGrid = document.getElementById("fragrance-grid");
/* This function takes the stored fragrance data in the array
and loops through each fragrance to generate an HTML card.
This allows me to reuse the same card structure for every
fragrance instead of individually coding each card. */

function displayFragrances(list) {
    fragranceGrid.innerHTML = "";

    list.forEach(function(fragrance) {

    fragranceGrid.innerHTML += `
        <article class="fragrance-card" tabindex="0">
            <div class="card-inner">

                <div class="card-front">
                    <img src="${fragrance.image}"
                         alt="${fragrance.name} perfume bottle">

                    <h3>${fragrance.name}</h3>
                    <div class="scent-families">
                        ${fragrance.family.split(", ").map(function(family) {
                            return `<span class="scent-tag">${family}</span>`;
                        }).join("")}
                    </div>
                </div>

                <div class="card-back">
                    <h3>${fragrance.name}</h3>

                    <p class="description">
                        ${fragrance.description}
                    </p>

                    <p><strong>Top:</strong> ${fragrance.top}</p>
                    <p><strong>Middle:</strong> ${fragrance.middle}</p>
                    <p><strong>Base:</strong> ${fragrance.base}</p>
                    <p><strong>Volume:</strong> ${fragrance.volume}</p>
                    <p><strong>Season:</strong> ${fragrance.season}</p>
                </div>

            </div>
        </article>
        `;
    });
}

displayFragrances(fragrances);

// search bar & filtering notes //
// connecting javascript to html //
const topFilter = document.getElementById("top-filter");
const middleFilter = document.getElementById("middle-filter");
const baseFilter = document.getElementById("base-filter");
const searchInput = document.getElementById("fragrance-search");

// automatically populate the filter dropdowns using the data stored in fragrances.js //

function populateFilter(filter, noteType) {
    let notes = []; /* create an empty array to store the notes */

    fragrances.forEach(function(fragrance) { /* loops through every fragrance in the array */
        notes = notes.concat(fragrance[noteType].split(", ")); /* the split separates a string of notes into individual array items */
    }); 

    notes = [...new Set(notes)]; /* removes duplicate notes */
    notes.sort(); /* sorts the notes alphabetically */

    notes.forEach(function(note) {
        filter.innerHTML += `<option value="${note}">${note}</option>`;
    }); // adds each note as an HTML dropdown option //
}

// call the populateFilter function for each filter dropdown //
populateFilter(topFilter, "top");
populateFilter(middleFilter, "middle");
populateFilter(baseFilter, "base");

function filterFragrances() {
    const searchTerm = searchInput.value.toLowerCase().trim(); 
    /* .value gets the value of the input field, 
    .toLowerCase() makes the search not case sensitive, 
    and .trim() removes whitespace from the beginning and end of the string */
    const filteredFragrances = fragrances.filter(function(fragrance) {
        return (
            fragrance.name.toLowerCase().includes(searchTerm) &&
            (topFilter.value === "" || fragrance.top.includes(topFilter.value)) &&
            (middleFilter.value === "" || fragrance.middle.includes(middleFilter.value)) &&
            (baseFilter.value === "" || fragrance.base.includes(baseFilter.value))
        );
    });

    /* .filter() loops through the original fragrance array and makes a new array containing only the fragrances strictly equal to (===) the search term. 
    .includes() checks if the fragrance name contains the search term. */

    displayFragrances(filteredFragrances);
}
// Update the displayed fragrances whenever a user changes a scent filter or types into the search bar. //
topFilter.addEventListener("change", filterFragrances);
middleFilter.addEventListener("change", filterFragrances);
baseFilter.addEventListener("change", filterFragrances);
searchInput.addEventListener("input", filterFragrances);

// makes clear filters button remove all selected filters //
const clearFilters = document.getElementById("clear-filters");

clearFilters.addEventListener("click", function() {
    topFilter.value = "";
    middleFilter.value = "";
    baseFilter.value = "";
    searchInput.value = "";

    displayFragrances(fragrances);
});

/* AI Disclosure:

I wasn't entirely sure how to go about generating the fragrance cards
and making the search bar and filters work together, so I had AI help
me break down the process step by step without writing any code.

Since a lot of these JavaScript methods were new to me, I also wanted
to make sure I actually understood what was happening rather than just
getting the code to work. I went back through the code line by line
and wrote my own comments to check my understanding of what each
piece of code does and why it's necessary.

Other resources that helped me understand these concepts:

JavaScript array methods:
https://www.w3schools.com/js/js_array_methods.asp

Connecting JavaScript to HTML:
https://www.w3schools.com/js/js_htmldom.asp

Removing duplicates using Set:
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set

Inserting JavaScript data into HTML using template literals:
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals

Understanding event listeners:
https://www.w3schools.com/js/js_htmldom_eventlistener.asp
*/

