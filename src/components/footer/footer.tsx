import tmdbLogo from "../../assets/tmdb.svg"

export default function Footer() {
  return (
    <footer style={{ textAlign: "center", padding: "24px 16px", fontSize: 12 }}>
      <img src={tmdbLogo} alt="TMDB 로고" width={80} />
      <p>This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
    </footer>
  );
}