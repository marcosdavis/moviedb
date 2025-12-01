/*
    @queryObj: A query string in a JSON object
    @seriesId: Stores the .query JSON value from queryObj
    @prevBtn: A button element
    @nextBtn: A button element
    @carDiv: A div element that holds the image carousel
    @creditDiv: A div element that holds the credit cards
    @imgArray: A array that holds all the series images
    @imgIndex: A variable to keep track of the current image
    @imgTranslate: A variable to keep track of the current displacement of all the images
 */
const queryObj = queryStringToJson(window.location.search);
const seriesId = queryObj.id;
const prevBtn = document.getElementById("prev-button");
const nextBtn = document.getElementById("next-button");
const sliDiv = document.getElementById("slider");
const creditDiv = document.getElementById("credits");
let imgArray = [];
let imgIndex = 0;
let imgTranslate = 0

// Add a event listener to creditDiv to take user to the person content page
cardEventListeners(creditDiv, 'credit');

// Get the series info based off of the id in seriesId
tvDetails(seriesId)
    .then(result => {
        document.getElementById("backdrop").setAttribute("src", `${imgUrl}w300${result.backdrop_path}`);
        document.getElementById("poster").setAttribute("src", `${imgUrl}w300${result.poster_path}`);
        document.getElementById("name").innerText = result.name;
        if (!result.last_air_date) {
            document.getElementById("release-date").innerText = `${result.first_air_date.split("-")[0]}-`;
        } else {
            document.getElementById("release-date").innerText = `${result.first_air_date.split("-")[0]}-${result.last_air_date.split("-")[0]}`;
        }
        if (!result.overview) {
            document.getElementById("overview").innerHTML = "Overview: N/A";
        } else {
            document.getElementById("overview").innerText = `Overview:
            ${result.overview}`;
        }
        document.getElementById("runtime").innerText = `Seasons: ${result.number_of_seasons}
        Episodes: ${result.number_of_episodes}`;
        if (!result.vote_average) {
            document.getElementById("vote-average").innerHTML = 'Vote Average: N/A';
        } else {
            document.getElementById("vote-average").innerText = `Vote Average: ${result.vote_average}`;
        }    
    })
    .catch(error => console.log(error));

// Make a call to get the credits for the people in the series based off the id
tvDetails(`${seriesId}/credits`)
    .then(result => createCreditCards(result.cast, creditDiv))
    .catch(error => console.log(error));

// Make a call to get the series images based off the id
tvImages(seriesId)
    .then(result => {
        result.posters.forEach(image => imgArray.push(image));
        result.backdrops.forEach(image => imgArray.push(image));
        result.logos.forEach(image => imgArray.push(image));
        makeImageCarousel(imgArray);
    })
    .catch(error => console.log(error));

// When the prev button is pressed, get the previous image in the carousel
// If there are no more images, do nothing
prevBtn.addEventListener("click", () => {
    if (imgIndex > 0) {
        sliDiv.style.transform = `translate(${imgTranslate += 100}%)`
        imgIndex--;
    } 
})

// When the next button is pressed, get the next image in the carousel
// If there are no more images, do nothing
nextBtn.addEventListener("click", async () => {
    const images = sliDiv.querySelectorAll(".image-container");
    if (imgIndex < images.length-1) {
        sliDiv.style.transform = `translate(${imgTranslate -= 100}%)`;
        imgIndex++;
    }
})

/*
    Create the image array to be used in the image carousel
    @array: An array of image file paths
*/
function makeImageCarousel(array) {
    array.forEach(img => {
        const imgItem = document.createElement("img");
        imgItem.setAttribute("src", `${imgUrl}w300${img.file_path}`)
        imgItem.classList.add("image-container");
        sliDiv.append(imgItem)
    })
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