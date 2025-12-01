/*
    @queryObj: A query string in a JSON object
    @movieName: Stores the .query JSON value from queryObj
    @movieDiv: A div element that holds the movie cards
    @prevBtn: A button element
    @nextBtn: A button element
    @pageNum: A variable to keep track of current page number
    @pageMax: A variable to keep track of total pages for query
 */
const queryObj = queryStringToJson(window.location.search);
const movieName = queryObj.query;
const movieDiv = document.getElementById("movie-div");
const prevBtn = document.getElementById("prev-button");
const nextBtn = document.getElementById("next-button");
let pageNum = 1;
let pageMax = 0;

// Add a event listener to movieDiv to take user to the movie content page
cardEventListeners(movieDiv, "movie")

// If nothing is in the query string, show the popluar movies pages
if (!movieName) {
    moviePopular()
        .then(result => {
            createMovieCards(result.results, movieDiv);
            // Store the total pages in pageMax
            pageMax = result.total_pages;
        })
        .catch(error => console.log(error));
} else {
    // If there is a query string, show the movie results
    searchInput.value = movieName.split("%20").join(" ");
    movieSearch(movieName)
        .then(result => {
            createMovieCards(result.results, movieDiv);
            // Store the total pages in pageMax
            pageMax = result.total_pages;
        })
        .catch(error => console.log(error));
}

// When the next button is pressed, get the next page of content and show the user
// If there are no more pages, do nothing
nextBtn.addEventListener("click", () => {
    if (!movieName && pageNum < pageMax) {
        moviePopular(pageNum += 1)
        .then(result => {
            movieDiv.innerHTML = " ";
            createMovieCards(result.results, movieDiv);
    })
            .catch(error => console.log(error));
    } else if (movieName && pageNum < pageMax) {
        movieSearch(movieName, pageNum += 1)
            .then(result => {
                movieDiv.innerHTML = " ";
                createMovieCards(result.results, movieDiv);
            })
            .catch(error => console.log(error));
    }
})

// When the prev button is pressed, get the previous page of content and show the user
// If there are no more pages, do nothing
prevBtn.addEventListener("click", () => {
    if (!movieName && pageNum > 1) {
        moviePopular(pageNum -= 1)
            .then(result => {
                movieDiv.innerHTML = " ";
                createMovieCards(result.results, movieDiv);
            })
            .catch(error => console.log(error));
    } else if (movieName && pageNum > 1) {
        movieSearch(movieName, pageNum -= 1)
            .then(result => {
                movieDiv.innerHTML = " ";
                createMovieCards(result.results, movieDiv);
            })
            .catch(error => console.log(error));
    }
});

// When the user uses the search bar, take them to the appropiate content page with there query.
// If the user wants to see results for the movie category, display the results on the current page.
document.getElementById("search-button").addEventListener("click", async () => {
    if (document.getElementById("categ").value === "all") {
        window.location.href = `index.html?query=${searchInput.value}`
    } else if (document.getElementById("categ").value === "movies") {
        // Eliminate the current elements in the movie div
        movieDiv.innerHTML = " ";
        movieSearch(searchInput.value)
        .then(result => createMovieCards(result.results.slice(0, 4), movieDiv))
        .catch(error => console.log(error));
    } else if (document.getElementById("categ").value === "television") {
        window.location.href = `tv.html?query=${searchInput.value}`;
    } else if (document.getElementById("categ").value === "people") {
        window.location.href = `people.html?query=${searchInput.value}`;
    }
});