import React from "react";
import s from "./Contact_us.module.scss";

const Contact_us = () => {
  return (
    <>
      <section className={s.forma}>
        <div className={s.container}>
          <h2 className={s.title}>
            <span className={s.highlight}>БЕСПЛАТНАЯ </span>
            ПРЕДВАРИТЕЛЬНАЯ КОНСУЛЬТАЦИЯ
          </h2>

          <div className={s.block}>
            <div className={s.box}></div>
            <div className={s.box}></div>
          </div>

          <p className={s.text}>
            Получите предварительную юридическую консультацию бесплатно,
            воспользовавшись предлагаемым сервисом и заполнив форму обращения на
            сайте
          </p>

          <form className={s.form}>
            <input
              className={s.inpName}
              type="text"
              placeholder="Ваше имя*"
              required
            />

            <div className={s.holder}>
              <input type="email" placeholder="Ваш email*" required />
              <input type="tel" placeholder="Ваш телефон*" required />
            </div>

            <textarea
              className={s.textarea}
              placeholder="Ваш вопрос*"
            ></textarea>

            <button className={s.submit} type="submit">
              ОТПРАВИТЬ
            </button>
          </form>
        </div>

        <img className={s.img} src="/lawyer.jpg" alt="broken" loading="lazy" />
      </section>
    </>
  );
};

export default Contact_us;
