/*
    @queryObj: A query string in a JSON object
    @tvName: Stores the .query JSON value from queryObj
    @tvDiv: A div element that holds the series cards
    @prevBtn: A button element
    @nextBtn: A button element
    @pageNum: A variable to keep track of current page number
    @pageMax: A variable to keep track of total pages for query
 */
const queryObj = queryStringToJson(window.location.search);
const tvName = queryObj.query;
const tvDiv = document.getElementById("tv-div");
const prevBtn = document.getElementById("prev-button");
const nextBtn = document.getElementById("next-button");
let pageNum = 1;
let pageMax = 0

// Add a event listener to tvDiv to take user to the movie content page
cardEventListeners(tvDiv, "series")

// If nothing is in the query string, show the popluar tv pages
if (!tvName) {
    tvPopular()
        .then(result => {
            createSeriesCards(result.results, tvDiv);
            // Store the total pages in pageMax
            pageMax = result.total_pages;
        })
        .catch(error => console.log(error));
} else {
    // If there is a query string, show the tv results
    searchInput.value = tvName.split("%20").join(" ");
    tvSearch(tvName)
        .then(result => {
            createSeriesCards(result.results, tvDiv);
            // Store the total pages in pageMax
            pageMax = result.total_pages;
        })
        .catch(error => console.log(error));
}

// When the next button is pressed, get the next page of content and show the user
// If there are no more pages, do nothing
nextBtn.addEventListener("click", () => {
    if (!tvName && pageNum < pageMax) {
        tvPopular(pageNum += 1)
        .then(result => {
            tvDiv.innerHTML = " ";
            createSeriesCards(result.results, tvDiv);
    })
            .catch(error => console.log(error));
    } else if (tvName && pageNum < pageMax) {
        tvSearch(tvName, pageNum += 1)
            .then(result => {
                tvDiv.innerHTML = " ";
                createSeriesCards(result.results, tvDiv);
            })
            .catch(error => console.log(error));
    }
})

// When the prev button is pressed, get the previous page of content and show the user
// If there are no more pages, do nothing
prevBtn.addEventListener("click", () => {
    if (!tvName && pageNum > 1) {
        tvPopular(pageNum -= 1)
            .then(result => {
                tvDiv.innerHTML = " ";
                createSeriesCards(result.results, tvDiv);
            })
            .catch(error => console.log(error));
    } else if (tvName && pageNum > 1) {
        tvSearch(tvName, pageNum -= 1)
            .then(result => {
                tvDiv.innerHTML = " ";
                createSeriesCards(result.results, tvDiv);
            })
            .catch(error => console.log(error));
    }
});

// When the user uses the search bar, take them to the appropiate content page with there query.
// If the user wants to see results for the tv category, display the results on the current page.
document.getElementById("search-button").addEventListener("click", async () => {
    if (document.getElementById("categ").value === "all") {
        window.location.href = `index.html?query=${searchInput.value}`
    } else if (document.getElementById("categ").value === "movies") {
        window.location.href = `movies.html?query=${searchInput.value}`
    } else if (document.getElementById("categ").value === "television") {
        // Eliminate the current elements in the tv div
        tvDiv.innerHTML = " ";
        tvSearch(searchInput.value)
            .then(result => createSeriesCards(result.results.slice(0, 4), tvDiv))
            .catch(error => console.log(error));
    } else if (document.getElementById("categ").value === "people") {
        window.location.href = `people.html?query=${searchInput.value}`;
    }
});