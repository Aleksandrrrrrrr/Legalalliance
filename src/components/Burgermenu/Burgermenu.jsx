import { useContext } from "react";
import s from "./Burgermenu.module.scss";
import { MyContext } from "../../context/Context";
import { Link } from "react-router-dom";

const Burgermenu = () => {
  const { isBurgerMenu, switchIsBurgerMenu } = useContext(MyContext);

  return (
    <>
      <div
        className={isBurgerMenu ? `${s.burgermenu} ${s.active}` : s.burgermenu}
        onClick={switchIsBurgerMenu}
      >
        <div className={s.container} onClick={(e) => e.stopPropagation()}>
          <div className={s.block}>
            <Link className={s.link} to={"/About_me"}>
              ОБО МНЕ
            </Link>

            <Link className={s.link} to={"/Price"}>
              СТОИМОСТЬ
            </Link>
            <Link className={s.link} to={"/Information"}>
              ИНФОРМАЦИЯ
            </Link>
            <Link className={s.link} to={"/Contact_us"}>
              КОНТАКТЫ
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Burgermenu;
