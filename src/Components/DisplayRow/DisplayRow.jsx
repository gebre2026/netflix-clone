// Fetches movie categories from TMDB API and renders them as SlideShow rows
import { useEffect, useState } from "react";
import styles from "./DisplayRow.module.css";
import SlideShow from "../SlideShow/SlideShow";
import { movieInstance } from "../../Utility/MovieInstance";
import requests from "../../Utility/RequestUrls";

function DisplayRow() {
  const [movies, setMovies] = useState({
    trending: [],
    netflixOriginals: [],
    topRated: [],
    action: [],
  });

  // Fetch all categories in parallel on mount
  useEffect(() => {
    async function fetchMovies() {
      try {
        const [trendingRes, netflixRes, topRatedRes, actionRes] =
          await Promise.all([
            movieInstance.get(requests.fetchTrending),
            movieInstance.get(requests.fetchNetflixOriginals),
            movieInstance.get(requests.fetchTopRated),
            movieInstance.get(requests.fetchActionMovies),
          ]);

        setMovies({
          trending: trendingRes.data.results,
          netflixOriginals: netflixRes.data.results,
          topRated: topRatedRes.data.results,
          action: actionRes.data.results,
        });
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    }
    fetchMovies();
  }, []);

  return (
    <div className={styles.mainWrapper}>
      <SlideShow title="Netflix Trending" movies={movies.trending} />
      <SlideShow title="Popular on Netflix" movies={movies.netflixOriginals} />
      <SlideShow title="Action" movies={movies.action} />
      <SlideShow title="Top Rated" movies={movies.topRated} />
    </div>
  );
}

export default DisplayRow;
