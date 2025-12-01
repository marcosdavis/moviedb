/*
    @queryObj: A query string in a JSON object
    @movieId: Stores the .query JSON value from queryObj
    @creditDiv: A div element that holds the credit cards
    @carDiv: A div element that holds the image carousel
 */
const queryObj = queryStringToJson(window.location.search);
const movieId = queryObj.id;
const creditDiv = document.getElementById("credits");
const carDiv = document.getElementById("carousel")

// Add a event listener to creditDiv to take user to the person content page
cardEventListeners(creditDiv, 'credit');

// Get the movie info based off of the id in moveId
movieDetails(movieId)
    .then(result => {
        document.getElementById("backdrop").setAttribute("src", `${imgUrl}w300${result.backdrop_path}`);
        document.getElementById("poster").setAttribute("src", `${imgUrl}w300${result.poster_path}`);
        document.getElementById("name").innerText = result.original_title;
        if (!result.release_date) {
            document.getElementById("release-date").innerHTML = 'Release Date: N/A';
        } else {
            document.getElementById("release-date").innerText = `Release Date: ${result.release_date}`;
        }
        if (!result.overview) {
            document.getElementById("overview").innerHTML = 'Overview: N/A';
        } else {
            document.getElementById("overview").innerText = `Overview:
            ${result.overview}`;
        }
        if (!result.runtime) {
            document.getElementById("runtime").innerHTML = 'Runtime: N/A';
        } else {
            document.getElementById("runtime").innerText = `Runtime: ${result.runtime} min`;
        }
        if (!result.vote_average) {
            document.getElementById("vote-average").innerHTML = 'Vote Average: N/A';
        } else {
            document.getElementById("vote-average").innerText = `Vote Average:${result.vote_average}`;
        }
    })
    .catch(error => console.log(error));

// Make a call to get the credits for the people in the movie
movieDetails(`${movieId}/credits`)
    .then(result => createCreditCards(result.cast, creditDiv))
    .catch(error => console.log(error));

// Make a call to get the movies images
movieImages(movieId)
    .then(result => makeImageCarousel(result.posters))
    .catch(error => console.log(error));

/*
    This function make the image carousel. It checks to see if the total images is long enough
    to be displayed on screen. If not, it extends the image array. The images move across the 
    screen till the hit the end, then they are deleted and put at the end of the carousel to be
    displayed again. The carousel is automatic
    @array: An array of image file paths
 */
function makeImageCarousel(array) {
    if (array.length >= 6){
        array.forEach(image => {
            const imgItem = document.createElement("img");
            imgItem.setAttribute("src", `${imgUrl}w300${image.file_path}`)
            imgItem.classList.add("image");
            carDiv.append(imgItem);
        });
    } else {
        while (carDiv.childNodes.length < 6) {
            array.forEach(image => {
                const imgItem = document.createElement("img");
                imgItem.setAttribute("src", `${imgUrl}w300${image.file_path}`)
                imgItem.classList.add("image");
                carDiv.append(imgItem);
            });
        }
    }
    setInterval(()=> {
        carDiv.childNodes.forEach(image => {
            image.animate([
                {transform: "translateX(0)"},
                {transform: "translateX(-100%)"}], 
                {
                duration: 1000,
                easing: "linear",
                iterations: "1",
            })
        })
        const posterCard = carDiv.removeChild(carDiv.firstChild);
        carDiv.append(posterCard);
    }, 1000)   
}

// When the user uses the search bar, take them to the appropiate content page with there query.
document.getElementById("search-button").addEventListener("click", async () => {
    if (document.getElementById("categ").value === "all") {
        window.location.href = `index.html?query=${searchInput.value}`
    } else if (document.getElementById("categ").value === "movies") {
        window.location.href = `movies.html?query=${searchInput.value}`;
    } else if (document.getElementById("categ").value === "television") {
        window.location.href = `tv.html?query=${searchInput.value}`;
    } else if (document.getElementById("categ").value === "people") {
        window.location.href = `people.html?query=${searchInput.value}`;
    }
});