import { safeFetch } from "../../utils/utils"

const baseUrl = "https://api.themoviedb.org/3"
const token = import.meta.env.VITE_TMDB_RAT
const header = {
  'Authorization': `Bearer ${token}`
}
const imgUrl = "https://image.tmdb.org/t/p/w185"

export const fetchTMDBData = async (id, type) => {
  const creditType = (type === "person") ? "movie_credits" : "credits"
  const url = `${baseUrl}/${type}/${id}/${creditType}?language=en-US`
  let final = []

  const res = await safeFetch(url, {}, { headers: header })

  if (!res.ok) return res

  const data = res.data?.cast || []
  if (type === "person") {
    for (let i = 0; i < data.length; i++) {
      final.push({
        name: data[i].title,
        id: data[i].id,
        img: imgUrl + data[i].poster_path
      })
    }
  } else {
    for (let i = 0; i < data.length; i++) {
      if (data[i].known_for_department === "Acting") {
        final.push({
          name: data[i].name,
          id: data[i].id,
          img: imgUrl + data[i].profile_path
        })
      }
    }
  }

  return final
}