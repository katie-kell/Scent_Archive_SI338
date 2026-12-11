/* const exploreGrid = document.getElementById("explore-grid");

// Calculate radar chart coordinates
// AI disclosure: The following code was made with the assistance of AI. 
// I had AI explain to me how to calculate where each point should appear on the radar chart using basic triginometric functions since I didn't know how to calculate them myself using basictrigonometric functions.


//After talking with my GSI, I realized that my SVG radar charts were not accessible to screen reader users because they were hidden using aria-hidden="true" and did not have an alternative text description. To address this, I switched to static images with descriptive alt text so I had to remove the getRadarPoints function which converts radar values to SVG coordinates. While this does limit the scalability of my website, I wanted to prioritize accessibility over the convenience of dynamically generating the charts.


/* 
function getRadarPoints(values) {
    return values.map(function(value, index) {
        const angle = index * Math.PI / 4;
        const radius = value * 20;

        const x = 150 + radius * Math.sin(angle);
        const y = 150 - radius * Math.cos(angle);

        return `${x},${y}`;
    }).join(" ");
}


// Display fragrance cards
// AI disclosure: The following code was also made with the assistance of AI. 
// I had AI help calculate the exact coordinates and generate the SVG structure for the radar chart
// including the octagonal grid, axes, and label positioning using my original sketches.
// I then incorporated my fragrance data and colors and fonts styles

fragrances.forEach(function(fragrance) { // Loop through each fragrance in the fragrances array
    exploreGrid.innerHTML += ` 
        <article class="explore-card">
            <img src="${fragrance.image}"
                 alt="${fragrance.name} perfume bottle">

            <h3>${fragrance.name}</h3>
            <p class="brand">${fragrance.brand}</p>

            <div class="radar-chart">
                <svg viewBox="0 0 300 300"
                     aria-hidden="true">

                    <!-- Outer octagon -->
                    <polygon
                        points="150,50 221,79 250,150 221,221
                                150,250 79,221 50,150 79,79"
                        fill="none"
                        stroke="#303D2B"
                        stroke-width="1"
                    />

                    <!-- Inner intensity levels -->
                    <g fill="none" stroke="#303D2B" stroke-width="0.5">

                        <polygon points="150,130 164,136 170,150 164,164
                                         150,170 136,164 130,150 136,136"/>

                        <polygon points="150,110 178,122 190,150 178,178
                                         150,190 122,178 110,150 122,122"/>

                        <polygon points="150,90 192,108 210,150 192,192
                                         150,210 108,192 90,150 108,108"/>

                        <polygon points="150,70 207,93 230,150 207,207
                                         150,230 93,207 70,150 93,93"/>

                    </g>

                    <!-- Radar axes -->
                    <g stroke="#303D2B" stroke-width="0.5">
                        <line x1="150" y1="150" x2="150" y2="50"/>
                        <line x1="150" y1="150" x2="221" y2="79"/>
                        <line x1="150" y1="150" x2="250" y2="150"/>
                        <line x1="150" y1="150" x2="221" y2="221"/>
                        <line x1="150" y1="150" x2="150" y2="250"/>
                        <line x1="150" y1="150" x2="79" y2="221"/>
                        <line x1="150" y1="150" x2="50" y2="150"/>
                        <line x1="150" y1="150" x2="79" y2="79"/>
                    </g>

                    <!-- Fragrance scent profile -->
                    <polygon
                        points="${getRadarPoints(fragrance.radar)}"
                        fill="#303D2B"
                        fill-opacity="0.25"
                        stroke="#303D2B"
                        stroke-width="2"
                    />

                    <!-- Scent characteristic labels -->
                    <g font-size="11"
                       text-anchor="middle"
                       fill="#303D2B">

                        <text x="150" y="35">Floral</text>
                        <text x="240" y="65">Sweet</text>
                        <text x="275" y="154">Citrus</text>
                        <text x="240" y="240">Earthy</text>
                        <text x="150" y="275">Woody</text>
                        <text x="60" y="240">Clean</text>
                        <text x="25" y="154">Oceanic</text>
                        <text x="60" y="65">Musk</text>

                    </g>

                    <!-- Intensity labels -->
                    <g font-size="9" fill="#303D2B">
                        <text x="157" y="134">1</text>
                        <text x="157" y="114">2</text>
                        <text x="157" y="94">3</text>
                        <text x="157" y="74">4</text>
                        <text x="157" y="54">5</text>
                    </g>

                </svg>
            </div>
        </article>
    `;
});

*/

// from my understanding 
// The radar: [3, 5, 0, 2, 3, 1, 0, 1] array (fragrances.js) stores the scent ratings, 
// and getRadarPoints(fragrance.radar) (explore.js) converts them into coordinates. 
// These coordinates are automatically inserted into an SVG polygon, 
// allowing me to reuse the same chart structure for all 12 fragrances 
// while adjusting its shape based on each fragrance’s data.

//other resources that help teach me: 
// https://www.w3schools.com/graphics/svg_polygon.asp
// https://developer.mozilla.org/en-US/docs/Web/SVG/Element/polygon