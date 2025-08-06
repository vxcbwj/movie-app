const movies = [
  {
    title: "Inception",
    genre: "Sci-Fi, Thriller",
    description:
      "A thief steals corporate secrets using dream-sharing technology.",
    image: "images/movie1.jpg",
  },
  {
    title: "The Dark Knight",
    genre: "Action, Crime",
    description: "Batman faces his toughest challenge: the Joker.",
    image: "images/movie2.jpg",
  },
  {
    title: "Interstellar",
    genre: "Adventure, Sci-Fi",
    description: "A team travels through a wormhole to save humanity.",
    image: "images/movie3.jpg",
  },
  {
    title: "La La Land",
    genre: "Romance, Drama",
    description: "A jazz musician and an aspiring actress fall in love.",
    image: "images/movie4.jpg",
  },
  {
    title: "Spirited Away",
    genre: "Animation, Fantasy",
    description: "A young girl enters a world of spirits and gods.",
    image: "images/movie5.jpg",
  },
  {
    title: "The Matrix",
    genre: "Sci-Fi, Action",
    description: "A hacker discovers the truth about his reality.",
    image: "images/movie6.jpg",
  },
];

const container = document.getElementById("movie-container");

movies.forEach((movie) => {
  const card = document.createElement("div");
  card.classList.add("movie-card");

  card.innerHTML = `
    <img class="movie-poster" src="${movie.image}" alt="${movie.title}" />
    <div class="movie-info">
      <h2 class="movie-title">${movie.title}</h2>
      <p class="movie-genre">${movie.genre}</p>
      <p class="movie-description">${movie.description}</p>
    </div>
  `;

  container.appendChild(card);
});
