import React from "react";
import s from "./About_me.module.scss";
const About_me = () => {
  return (
    <>
      <section className={s.section5}>
        <h2 className={s.title}>
          ОБО <span className={s.accent}>МНЕ</span>
        </h2>

        <h3 className={s.subtitle}>
          Краткая информация, биография, опыт работы
        </h3>

        <div className={s.container_1}>
          <div className={s.box}></div>
          <div className={s.box}></div>
        </div>

        <div className={s.container_2}>
          <div className={s.block}>
            <p className={s.mainText}>
              Из семьи потомственных адвокатов в третьем поколении В 1994 году
              окончил Ташкентский Государственный Юридический институт
            </p>

            <p className={s.text}>
              Начло практики и правозащитной деятельности - 1995 год.
              Параллельно окончил Ташкентский Государственный Экономический
              Университет.
            </p>

            <p className={s.text}>
              Специализируюсь на гражданском, брачно-семейном и корпоративном
              правах. Участвовал в значительном количестве гражданских,
              хозяйственных, административных и уголовных дел, представляя
              интересы и защищая свободы и законные права своих доверителей –
              граждан, индивидуальных предпринимателей и юридических лиц.
            </p>
          </div>

          <img className={s.img} src="/lawyer.jpg" alt="broken" />
        </div>
      </section>
    </>
  );
};

export default About_me;
