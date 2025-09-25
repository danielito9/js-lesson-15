const params = new URLSearchParams (window.location.search)
const setMovies = (data) => {
    document.querySelector("#title").innerHTML = data.name
    document.querySelector("#releaseDate").innerHTML = data.releaseDate
    document.querySelector("#genreList").innerHTML = data.genres.join(", ")
    document.querySelector("#ratingBadge").innerHTML = `Рейтинг: ${data.rating}/5`
    document.querySelector("#stars").innerHTML = Array.from({length:data.rating}).map(() => "★").join("")
    document.querySelector("#subNumber").innerHTML = data.rating + ".0"
    document.querySelector("#description").innerHTML = data.description
    document.querySelector("#cardImage").src = data.cardImage
    document.querySelector(".form-card #infoRelease").innerHTML = data.releaseDate
    document.querySelector(".form-card #infoGenres").innerHTML = data.genres.join(", ")
    document.querySelector("#hero").style.backgroundImage = `url(${data.bannerImage})`
}

const getMovie = () => {
    const id = params.get("id")
    fetch(`https://68d1197ce6c0cbeb39a38712.mockapi.io/movie/${id}`)
    .then ((response) => response.json())
    .then((data) => setMovies(data))
}
getMovie();
