import { Link } from "react-router-dom";
import s from "./Nav.module.scss";
import Burgermenu from "../Burgermenu/Burgermenu";
import { useContext } from "react";
import { MyContext } from "../../context/Context";

const Nav = () => {
  const { switchIsBurgerMenu } = useContext(MyContext);

  return (
    <>
      <Burgermenu />

      <nav className={s.nav}>
        <div className={s.block1}>
          <a href="tel:+998974558372" className={s.number}>
            +998 (97) 455 83 72
          </a>
          <div className={s.links}>
            <a className={s.link} href="https://t.me/+998974558372">
              <img className={s.img} src="/telegram.png" alt="broken" />
            </a>
            <a className={s.link} href="https://wa.me/998974558372">
              <img className={s.img} src="/whatsapp.png" alt="broken" />
            </a>
          </div>
        </div>

        <div className={s.block2}>
          <Link className={s.link} to={"/Homepage"}>
            <img
              className={s.logo}
              src="/shutterstock_2296347057-01.svg"
              alt="broken"
            />
          </Link>
          <div className={s.box}>
            <Link className={s.info} to={"/About_me"}>
              ОБО МНЕ
            </Link>

            <Link className={s.info} to={"/Price"}>
              СТОИМОСТЬ
            </Link>
            <Link className={s.info} to={"/Information"}>
              ИНФОРМАЦИЯ
            </Link>
            <Link className={s.info} to={"/Contact_us"}>
              КОНТАКТЫ
            </Link>
          </div>

          <img
            onClick={switchIsBurgerMenu}
            className={s.menu}
            src="/Hamburger_icon.svg.png"
            alt="Hamburger_icon"
          />
        </div>
      </nav>
    </>
  );
};

export default Nav;
