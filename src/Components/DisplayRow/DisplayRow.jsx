// Fetches movie categories from TMDB API and renders them as SlideShow rows
import { useEffect, useState } from "react";
import styles from "./DisplayRow.module.css";
import SlideShow from "../SlideShow/SlideShow";
import { movieInstance } from "../../Utility/movieinstance";
import requests from "../../Utility/requestUrls";

function DisplayRow() {
  const [movies, setMovies] = useState({
    trending: [],
    netflixOriginals: [],
    topRated: [],
    action: [],
  });
  const [error, setError] = useState(null);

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
        setError("Failed to load movies. Please try again later.");
      }
    }
    fetchMovies();
  }, []);

  if (error) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <p style={{ color: "white" }}>{error}</p>
      </div>
    );
  }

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
