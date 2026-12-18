import { Link } from "react-router-dom";
import styles from "./notFound.module.css";

type Props = { message?: string };

export default function NotFound({
  message = "페이지를 찾을 수 없습니다.",
}: Props) {
  return (
    <main className={styles.container}>
      <p className={styles.code}>404</p>
      <h1>{message}</h1>
      <p>주소가 잘못되었거나 삭제된 페이지입니다.</p>
      <Link to="/" className={styles.home}>
        홈으로 가기
      </Link>
    </main>
  );
}