import s from "./Footer.module.scss";

const Footer = () => {
  return (
    <>
      <footer className={s.footer}>
        <div className={s.container}>
          <div className={s.block_1}>
            <h2 className={s.title}>МЕНЮ</h2>

            <ul className={s.box}>
              <li className={s.holder}>
                <i className="fa fa-angle-double-right" aria-hidden="true"></i>
                <p className={s.text}>Обо мне</p>
              </li>

              <li className={s.holder}>
                <i className="fa fa-angle-double-right" aria-hidden="true"></i>
                <p className={s.text}>Стоимость</p>
              </li>

              <li className={s.holder}>
                <i className="fa fa-angle-double-right" aria-hidden="true"></i>
                <p className={s.text}>Информация</p>
              </li>

              <li className={s.holder}>
                <i className="fa fa-angle-double-right" aria-hidden="true"></i>
                <p className={s.text}>Контакты</p>
              </li>
            </ul>
          </div>

          <div className={s.block_1}>
            <h2 className={s.title}>Контакты</h2>

            <ul className={s.box}>
              <a href="tel:+998974558371" className={s.holder}>
                <i className="fa fa-phone" aria-hidden="true"></i>
                <p className={s.text}>+99897 4558371</p>
              </a>

              <a href="https://t.me/+998974558372" className={s.holder}>
                <i className="fa fa-telegram" aria-hidden="true"></i>
                <p className={s.text}>+99897 4558372</p>
              </a>

              <a href="https://wa.me/998974558372" className={s.holder}>
                <i className="fa fa-whatsapp" aria-hidden="true"></i>
                <p className={s.text}>+99897 4558372</p>
              </a>
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
