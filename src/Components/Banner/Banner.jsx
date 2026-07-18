// Hero banner: fetches a random Netflix Original and displays it with Play/Info buttons
import { useEffect, useState } from "react";
import NetflixBannerLogo from "../../assets/image/logo.png";
import { Play, Info } from "lucide-react";
import styles from "./Banner.module.css";
import { movieInstance } from "../../Utility/movieinstance";
import requests from "../../Utility/requestUrls";

const BANNER_BASE = "https://image.tmdb.org/t/p/original/";

function Banner() {
  const [bannerImage, setBannerImage] = useState(null);
  const [error, setError] = useState(null);

  // Fetch Netflix Originals and pick a random one for the hero banner
  useEffect(() => {
    async function fetchBannerImage() {
      try {
        const request = await movieInstance.get(requests.fetchNetflixOriginals);
        setBannerImage(
          request.data.results[Math.floor(Math.random() * request.data.results.length)],
        );
      } catch (error) {
        console.error("Error fetching banner image:", error);
        setError("Failed to load content. Please try again later.");
      }
    }
    fetchBannerImage();
  }, []);

  // Truncate overview text to n characters
  function truncate(str, n) {
    return str?.length > n ? str.slice(0, n - 1) + "..." : str;
  }

  if (error) {
    return (
      <div className={styles.banner} style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <p style={{ color: "white", fontSize: "1.2rem" }}>{error}</p>
      </div>
    );
  }

  if (!bannerImage) {
    return <div className={styles.banner}></div>;
  }

  return (
    <div
      className={styles.banner}
      style={{
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundImage: `url("${BANNER_BASE}${bannerImage?.backdrop_path}")`,
      }}
    >
      <div className={styles.contents}>
        <img className={styles.logoImg} src={NetflixBannerLogo} alt="Netflix Logo" />
        <h1 className={styles.title}>{bannerImage?.original_name}</h1>
        <h1 className={styles.description}>{truncate(bannerImage?.overview, 120)}</h1>
        <div className={styles.buttonContainer}>
          <button className={styles.button}>
            <Play size={30} />
            Play
          </button>
          <button className={styles.button}>
            <Info size={30} />
            My List
          </button>
        </div>
      </div>
      {/* Gradient fade at the bottom */}
      <div className={styles.fadeBottom}></div>
    </div>
  );
}

export default Banner;
