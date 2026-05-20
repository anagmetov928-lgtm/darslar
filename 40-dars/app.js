const movies = [
  { name: 'Avatar', likes: 456 },
  { name: 'Harry Potter', likes: 484 },
  { name: 'Titanic', likes: 987 },
  { name: 'Sitve Jobs', likes: 156 },
  { name: 'Sherlock', likes: 574 },
]

movies.forEach((movie) => {
  const result = `Kino nomi: ${movie.name}🎬, Likes: ${movie.likes}❤️`
  console.log(result)
})