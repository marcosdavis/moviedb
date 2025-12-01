/*
    This file contains functions and event listeners used throughout the program, not just one page.
    @searchInput: A input element
    @movieButton: An anchor element for movies.html
    @tvButton: An anchor element for tv.html
    @personButton: An anchor element for people.html
    @isMenuOpen: A variable to keep track of when drop down menu is open
 */
const searchInput = document.getElementById("search-text");
const movieButton = document.getElementById("movie-button");
const tvButton = document.getElementById("tv-button");
const personButton = document.getElementById("person-button");
let isMenuOpen = false;

// When passed element is clicked, take user to the desired content page
function searchEventListeners(element) {
    element.addEventListener("click", e => {
        e.preventDefault();
        window.location.href = `${element.href}`;
    })
}

/*
    When passed element is clicked, display animation and then take user to items
    content page
    @element: A html element
    @type: A string that indicates the type of card the user clicked
 */
function cardEventListeners(element, type) {
    element.addEventListener("click", e => {
        e.preventDefault();
        e.target.closest(`.${type}-card`).animate([{transform: "rotate(360deg)"}],
        {
            duration: 200,
            iteration: "1",
            easing: "ease-out"
        })
        e.target.closest(`.${type}-card`).addEventListener("animationend", e => {
            const targetCard = e.target.closest(`.${type}-card`);
            // Check the type of card clicked, then take the user to that cards content page passed off of their id
            if (type === 'media') {
                if (targetCard.getAttribute("data-media-type") === "movie") {
                    window.location.href = `movie.html?id=${targetCard.getAttribute("data-credit-id")}`;
                } else if (targetCard.getAttribute("data-media-type") === "tv") {
                    window.location.href = `series.html?id=${targetCard.getAttribute("data-credit-id")}`;
                }            
            } else if (type === 'credit') {
                window.location.href = `person.html?id=${targetCard.getAttribute(`data-${type}-id`)}`;    
            } else {
                window.location.href = `${type}.html?id=${targetCard.getAttribute(`data-${type}-id`)}`;    
            }
        })
    })
}


// Add the listener to each anchor button
searchEventListeners(movieButton);
searchEventListeners(tvButton);
searchEventListeners(personButton);

/*
    For each item in the array, create a card that holds the movie information
    @array: A array of movie items
    @container: A div element that the cards get appeneded to
*/
function createMovieCards(array, container) {
    array.forEach(entry => {
        const movieCard = document.createElement("div");
        const movieTitle = document.createElement("div");
        const moviePic = document.createElement("img");
        const movieYear = document.createElement("div");
        const movieVote = document.createElement("div");
        movieCard.classList.add("movie-card");
        movieTitle.classList.add("movie-title");
        moviePic.classList.add("movie-picture");
        movieYear.classList.add("movie-year");
        movieVote.classList.add("movie-vote");
        movieTitle.innerText = entry.original_title;
        moviePic.setAttribute("src", `${imgUrl}w300/${entry.poster_path}`);
        movieYear.innerText = `Release Date: ${entry.release_date}`;
        movieVote.innerText = `Vote Average: ${entry.vote_average}`;
        movieCard.dataset.movieId = entry.id;
        movieCard.dataset.totalPage = entry.total_pages;
        movieCard.append(movieTitle, moviePic, movieYear, movieVote);
        container.append(movieCard);
    })
}


/*
    For each item in the array, create a card that holds the series information
    @array: A array of series items
    @container: A div element that the cards get appeneded to
*/
function createSeriesCards(array, container) {
    array.forEach(entry => {
        const serCard = document.createElement("div");
        const serTitle = document.createElement("div");
        const serPic = document.createElement("img");
        const serYear = document.createElement("div");
        const serVote = document.createElement("div");
        serCard.classList.add("series-card");
        serTitle.classList.add("series-title");
        serPic.classList.add("series-picture");
        serYear.classList.add("series-year");
        serVote.classList.add("series-vote");
        serTitle.innerText = entry.name;
        serPic.setAttribute("src", `${imgUrl}w300/${entry.poster_path}`);
        serYear.innerText = ` First Air Date: ${entry.first_air_date}`;
        serVote.innerText = `Vote Average: ${entry.vote_average}`;
        serCard.dataset.seriesId = entry.id;
        serCard.dataset.totalPage = entry.total_pages;
        serCard.append(serTitle, serPic, serYear, serVote);
        container.append(serCard);
    })
}

/*
    For each item in the array, create a card that holds the person information
    @array: A array of person items
    @container: A div element that the cards get appeneded to
*/
function createPersonCards(array, container) {
    array.forEach(entry => {
        const personCard = document.createElement("div");
        const personName = document.createElement("div");
        const personPic = document.createElement("img");
        personCard.classList.add("person-card");
        personName.classList.add("person-name");
        personPic.classList.add("person-picture");
        personName.innerText = entry.name;
        personCard.dataset.personId = entry.id;
        personPic.setAttribute("src", `${imgUrl}w300/${entry.profile_path}`);
        personCard.append(personName, personPic);
        container.append(personCard);
    })
}

/*
    For each item in the array, create a card that holds the credit information
    @array: A array of credit items
    @container: A div element that the cards get appeneded to
*/
function createCreditCards(array, container) {
    array.forEach(entry => {
        const creditCard = document.createElement("div");
        const creditName = document.createElement("div");
        const creditChar = document.createElement("div");
        const creditPic = document.createElement("img");
        creditCard.classList.add("credit-card");
        creditName.classList.add("credit-char");
        creditChar.classList.add("credit-name");
        creditPic.classList.add("credit-picture");
        creditName.innerText = entry.name;
        creditChar.innerText = entry.character;
        creditCard.dataset.creditId = entry.id;
        creditPic.setAttribute("src", `${imgUrl}w300/${entry.profile_path}`);
        creditCard.append(creditName, creditChar, creditPic);
        container.append(creditCard);
    })
}

// Check if the menu icon was clicked so that the menu can drop down
document.getElementById("menu-icon").addEventListener("click", () => {
    isMenuOpen = !isMenuOpen;
    document.getElementById("button-div").dataset.open = `${isMenuOpen}`;
    document.getElementById("mask").dataset.open = `${isMenuOpen}`
});

// When the mask is clicked, close the menu
document.getElementById("mask").addEventListener("click", () => {
    isMenuOpen = !isMenuOpen;
    document.getElementById("button-div").dataset.open = `${isMenuOpen}`;
    document.getElementById("mask").dataset.open = `${isMenuOpen}`
});