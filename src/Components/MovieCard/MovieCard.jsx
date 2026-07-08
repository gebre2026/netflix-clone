// Movie poster card with hover tooltip showing details, buttons, and metadata
import styles from "./MovieCard.module.css";
import { FaCirclePlay } from "react-icons/fa6";
import { BsPlusCircle } from "react-icons/bs";
import { GoCheckCircleFill } from "react-icons/go";
import { IoIosArrowDropdownCircle } from "react-icons/io";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";

function MovieCard({ movie }) {
  const genres = ["Adventure", "Action", "Thriller"];

  return (
    <div className={styles.cardWrapper}>
      {/* Poster thumbnail */}
      <img
        className={styles.poster}
        src={
          movie?.poster_path
            ? `${IMAGE_BASE}${movie.poster_path}`
            : "https://via.placeholder.com/300x450?text=No+Image"
        }
        alt={movie?.title || "Movie Poster"}
      />

      {/* Expanded hover card */}
      <div className={styles.hoverCard}>
        {/* Backdrop or poster image */}
        <img
          className={styles.hoverImage}
          src={
            movie?.backdrop_path
              ? `${IMAGE_BASE}${movie.backdrop_path}`
              : movie?.poster_path
              ? `${IMAGE_BASE}${movie.poster_path}`
              : "https://via.placeholder.com/500x300?text=No+Image"
          }
          alt={movie?.title || "Movie"}
        />

        {/* Recently Added badge */}
        <div className={styles.badge}>Recently Added</div>

        {/* Action buttons: Play, Add, Check, More Info */}
        <div className={styles.buttonsRow}>
          <div className={styles.circleButton}>
            <FaCirclePlay size={20} />
          </div>
          <div className={styles.circleButton}>
            <BsPlusCircle size={20} />
          </div>
          <div className={styles.circleButton}>
            <GoCheckCircleFill size={20} />
          </div>
          <div className={styles.circleButtonSmall}>
            <IoIosArrowDropdownCircle size={20} />
          </div>
        </div>

        {/* Rating, category, quality tags */}
        <div className={styles.metaRow}>
          <span className={styles.tag}>U/A 16+</span>
          <span className={styles.dot}>•</span>
          <span className={styles.tag}>Movie</span>
          <span className={styles.dot}>•</span>
          <span className={styles.tag}>HD</span>
        </div>

        {/* Genre labels */}
        <div className={styles.genres}>
          {genres.map((genre, index) => (
            <span key={index}>
              {genre}
              {index < genres.length - 1 && <span className={styles.dot}> • </span>}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
