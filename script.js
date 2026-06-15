let btn = document.querySelector(".search-button");
btn.addEventListener("click", (e) => {
  let inpValue = document.querySelector("#movieinput").value;
  console.log(inpValue);

  const cardContainer = document.querySelector(".card-container");

  

  cardContainer.innerHTML = "";

  const API_KEY = "407fc75d81ea22629a1ec44e940c37e0";
  const query = inpValue;

  if (!query) {
    alert("Please enter a movie name");
    return;
  }

  fetch(
    `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`,
  )
    .then((res) => res.json())
    .then((data) => {

      return data;
    })
    .then(({ results }) => {

        

        const movie = results[0];
        
        const cardContainer = document.querySelector(".card-container");

        if (results.length === 0) {
            cardContainer.innerHTML = "<p>No movies found</p>";
            return;
        }
        // Create movie-card
        const movieCard = document.createElement("div");
        movieCard.className = "movie-card";

        // Poster
        const poster = document.createElement("div");
        poster.className = "poster";

        const posterText = document.createElement("span");
        let posterImg = document.createElement("img");
        posterImg.setAttribute(
          "src",
          `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
        );
        posterImg.setAttribute("alt", "Hello");
        posterImg.className = "posterImg";

        posterText.appendChild(posterImg);

        poster.appendChild(posterText);


        const cardContent = document.createElement("div");
        cardContent.className = "card-content";

        const titleRow = document.createElement("div");
        titleRow.className = "title-row";

        const title = document.createElement("h4");
        title.textContent = movie.original_title;

        const rating = document.createElement("span");
        rating.className = "rating";
        rating.textContent = `⭐ ${movie.vote_average}`;

        titleRow.append(title, rating);

        // Overview
        const overview = document.createElement("p");
        overview.className = "overview";
        overview.textContent = movie.overview;

        // Footer
        const cardFooter = document.createElement("div");
        cardFooter.className = "card-footer";

        const viewBtn = document.createElement("button");
        viewBtn.className = "view-btn";
        viewBtn.textContent = movie.original_language;

        const tmdb = document.createElement("span");
        tmdb.className = "tmdb";
        tmdb.textContent = movie.release_date;

        cardFooter.append(viewBtn, tmdb);

        cardContent.append(titleRow, overview, cardFooter);
        movieCard.append(poster, cardContent);
        cardContainer.appendChild(movieCard);
        });
    });
