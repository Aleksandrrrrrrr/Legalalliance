import s from "./Home.module.scss";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
      <div className={s.container}>
        <img
          className={s.logotip}
          src="/shutterstock_2296347057-01.svg"
          alt="broken"
        />
        <h1 className={s.defence}>ПРОФЕССИОНАЛЬНАЯ ПРАВОВАЯ ЗАЩИТА</h1>
        <h1 className={s.helpness}>ЮРИДИЧЕСКАЯ ПОМОЩЬ</h1>
        <h1 className={s.slogan}>Мы защищаем то, что для вас ценно</h1>

        <Link className={s.writeus} to={"/Forma"}>
          <div className={s.write}>
            <p className={s.w}>НАПИШИТЕ НАМ</p>
          </div>
        </Link>
      </div>
    </>
  );
};

export default Home;
