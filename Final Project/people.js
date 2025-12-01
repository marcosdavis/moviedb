/*
    @queryObj: A query string in a JSON object
    @peopleName: Stores the .query JSON value from queryObj
    @peopleDiv: A div element that holds the person cards
    @prevBtn: A button element
    @nextBtn: A button element
    @pageNum: A variable to keep track of current page number
    @pageMax: A variable to keep track of total pages for query
 */
const queryObj = queryStringToJson(window.location.search);
const peopleName = queryObj.query;
const peopleDiv = document.getElementById("people-div")
const prevBtn = document.getElementById("prev-button");
const nextBtn = document.getElementById("next-button");
let pageNum = 1;
let pageMax = 0;

// Add a event listener to peopleDiv to take user to the people content page
cardEventListeners(peopleDiv, "person")

// If nothing is in the query string, show the popluar people pages
if (!peopleName) {
    peoplePopular()
    .then(result => {
        createPersonCards(result.results, peopleDiv);
        // Store the total pages in pageMax
        pageMax = result.total_pages;
    })
    .catch(error => console.log(error));
} else {
    // If there is a query string, show the people results
    searchInput.value = peopleName.split("%20").join(" ");
    peopleSearch(peopleName)
    .then(result => {
        createPersonCards(result.results, peopleDiv);
        // Store the total pages in pageMax
        pageMax = result.total_pages;
    })
    .catch(error => console.log(error));
}

// When the next button is pressed, get the next page of content and show the user
// If there are no more pages, do nothing
nextBtn.addEventListener("click", () => {
    if (!peopleName && pageNum < pageMax) {
        peoplePopular(pageNum += 1)
        .then(result => {
            peopleDiv.innerHTML = " ";
            createPersonCards(result.results, peopleDiv);
    })
            .catch(error => console.log(error));
    } else if (peopleName && pageNum < pageMax) {
        peopleSearch(peopleName, pageNum += 1)
            .then(result => {
                peopleDiv.innerHTML = " ";
                createPersonCards(result.results, peopleDiv);
            })
            .catch(error => console.log(error));
    }
})

// When the prev button is pressed, get the previous page of content and show the user
// If there are no more pages, do nothing
prevBtn.addEventListener("click", () => {
    if (!peopleName && pageNum > 1) {
        peoplePopular(pageNum -= 1)
            .then(result => {
                peopleDiv.innerHTML = " ";
                createPersonCards(result.results, peopleDiv);
            })
            .catch(error => console.log(error));
    } else if (peopleName && pageNum > 1) {
        peopleSearch(peopleName, pageNum -= 1)
            .then(result => {
                peopleDiv.innerHTML = " ";
                createPersonCards(result.results, peopleDiv);
            })
            .catch(error => console.log(error));
    }
});

// When the user uses the search bar, take them to the appropiate content page with there query.
// If the user wants to see results for the people category, display the results on the current page.
document.getElementById("search-button").addEventListener("click", async () => {
    if (document.getElementById("categ").value === "all") {
        window.location.href = `index.html?query=${searchInput.value}`
    } else if (document.getElementById("categ").value === "movies") {
        window.location.href = `movies.html?query=${searchInput.value}`
    } else if (document.getElementById("categ").value === "television") {
        window.location.href = `tv.html?query=${searchInput.value}`;
    } else if (document.getElementById("categ").value === "people") {
        // Eliminate the current elements in the people div
        peopleDiv.innerHTML = " ";
        peopleSearch(searchInput.value)
        .then(result => createPersonCards(result.results.slice(0, 4), peopleDiv))
        .catch(error => console.log(error));
    }
});