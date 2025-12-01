/*
    @queryObj: A query string in a JSON object
    @mediaName: Stores the .query JSON value from queryObj
    @movieDiv: A div element that holds the movie cards
    @peopleDiv: A div element that holds the perosn cards
    @tvDiv: A div element that holds the series cards
 */
const queryObj = queryStringToJson(window.location.search);
const mediaName = queryObj.query;
const movieDiv = document.getElementById("movie-div");
const peopleDiv = document.getElementById("people-div");
const tvDiv = document.getElementById("tv-div");


// Add event listeners to the content divs that take user to appropiate content details page
cardEventListeners(movieDiv, "movie")    
cardEventListeners(peopleDiv, "person")
cardEventListeners(tvDiv, "series")

// If nothing is in the query string, show the first 4 popluar items for movies, people, and tv series
if (!mediaName) {
    moviePopular()
        .then(result => createMovieCards(result.results.slice(0, 4), movieDiv))
        .catch(error => console.log(error));
    peoplePopular()
        .then(result => createPersonCards(result.results.slice(0, 4), peopleDiv))
        .catch(error => console.log(error));
    tvPopular()
        .then(result => createSeriesCards(result.results.slice(0, 4), tvDiv))
        .catch(error => console.log(error));
} else {
    // If there is a query string, show the desired results to the user
    movieSearch(mediaName)
        .then(result => createMovieCards(result.results.slice(0, 4), movieDiv))
        .catch(error => console.log(error));
    peopleSearch(mediaName)
        .then(result => createPersonCards(result.results.slice(0, 4), peopleDiv))
        .catch(error => console.log(error));
    tvSearch(mediaName)
        .then(result => createSeriesCards(result.results.slice(0, 4), tvDiv))
        .catch(error => console.log(error));
}

// When the user uses the search bar, take them to the appropiate content page with there query.
// If the user wants to see results for every category, display the results on the current page.
document.getElementById("search-button").addEventListener("click", async () => {
    // Eliminate the current elements in the content divs
    movieDiv.innerHTML = " ";
    peopleDiv.innerHTML = " ";
    tvDiv.innerHTML = " ";
    if (document.getElementById("categ").value === "all") {
        movieSearch(searchInput.value)
            .then(result => createMovieCards(result.results.slice(0, 4), movieDiv))
            .catch(error => console.log(error));
        peopleSearch(searchInput.value)
            .then(result => createPersonCards(result.results.slice(0, 4), peopleDiv))
            .catch(error => console.log(error));
        tvSearch(searchInput.value)
            .then(result => createSeriesCards(result.results.slice(0, 4), tvDiv))
            .catch(error => console.log(error));
    } else if (document.getElementById("categ").value === "movies") {
        window.location.href = `movies.html?query=${searchInput.value}`;
    } else if (document.getElementById("categ").value === "television") {
        window.location.href = `tv.html?query=${searchInput.value}`;
    } else if (document.getElementById("categ").value === "people") {
        window.location.href = `people.html?query=${searchInput.value}`;
    }
});
