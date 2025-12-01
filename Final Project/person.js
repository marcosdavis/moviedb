/*
    @queryObj: A query string in a JSON object
    @personId: Stores the .query JSON value from queryObj
    @creditDiv: A div element that holds the credit cards
 */
const queryObj = queryStringToJson(window.location.search);
const personId = queryObj.id;
const creditDiv = document.getElementById("credits");

// Add a event listener to creditDiv to take user to the person content page
cardEventListeners(creditDiv, 'media');

// Get the person info based off of the id in personId
personDetails(personId)
    .then(result => {
        document.getElementById("name").innerText = result.name
        if (result.birthday && result.deathday) {
            document.getElementById("birthday").innerText = `Birthday: ${result.birthday}
            Deathday: ${result.deathday}`
        } else if (result.birthday && !result.deathday) {
            document.getElementById("birthday").innerText = `Birthday: ${result.birthday}`
        } else {
            document.getElementById("birthday").innerHTML = 'Birthday: N/A'
        }

        if (result.place_of_birth) {
            document.getElementById("birth-place").innerText = `Birthplace: ${result.place_of_birth}`
        } else {
            document.getElementById("birth-place").innerHTML = 'Birthplace: N/A'
        }

        if (result.biography) {
            document.getElementById("bio").innerText = `Biography: 
            ${result.biography}`
        } else {
            document.getElementById("bio").innerHTML = `Biography: 
                N/A`
        }
    })
    .catch(error => console.log(error));

// Make a call to get the persons image based off of the id
personImages(personId)
    .then(result => {
        document.getElementById("picture").setAttribute("src", `${imgUrl}w300${result.profiles[0].file_path}`);
        document.getElementById("picture").style.border = "black 5px solid";
        document.getElementById("picture").style.borderRadius = "5%";
    })
    .catch(error => console.log(error));

// Make a call to get the persons total credits based off of the id
// And then create the media cards
personDetails(`${personId}/combined_credits`)
    .then(result => {
        result.cast.forEach(entry => {
            const medCredCard = document.createElement("div");
            const medCredChar = document.createElement("div");
            const medCredDate = document.createElement("div");
            const medCredPic = document.createElement("img");
            medCredCard.classList.add("media-card");
            medCredDate.classList.add("media-date");
            medCredChar.classList.add("media-char");
            medCredPic.classList.add("media-picture");
            medCredChar.innerText = `Character: ${entry.character}`;
            medCredCard.dataset.creditId = entry.id;
            medCredCard.dataset.mediaType = entry.media_type;
            if (entry.media_type === "movie") {
                medCredDate.innerText = `Release Date:
                ${entry.release_date}`;
            } else if (entry.media_type === "tv") {
                medCredDate.innerText = `Air Date:
                ${entry.first_air_date}`;
            }
            medCredPic.setAttribute("src", `${imgUrl}w300/${entry.poster_path}`);
            medCredCard.append(medCredPic, medCredChar, medCredDate);
            creditDiv.append(medCredCard);
        })
    })
    .catch(error => console.log(error))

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
