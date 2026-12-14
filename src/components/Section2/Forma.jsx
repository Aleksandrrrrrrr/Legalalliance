import s from "./Forma.module.scss";
import axios from "axios";

const Forma = () => {
  const handleSubmit = async (event) => {
    event.preventDefault();

    const token = "6993984685:AAHZu4xgjsFNSfbivMv1uLs32vRV2SEitzM";
    const chatId = "-4581088866";
    const urlApi = `https://api.telegram.org/bot${token}/sendMessage`;

    const formData = new FormData(event.currentTarget);
    const fields = Object.fromEntries(formData);

    const sendMessage = `Name: ${fields.name}
Email: ${fields.email}
Phone: ${fields.phone}
Question: ${fields.question}`;

    try {
      await axios.post(urlApi, {
        chat_id: chatId,
        text: sendMessage,
      });

      notify.success("Data send correctly");
    } catch (error) {
      notify.error("Data send incorrectly");
      console.log(error);
    }
  };

  return (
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

        <form className={s.form} onSubmit={handleSubmit}>
          <input
            className={s.inpName}
            type="text"
            placeholder="Ваше имя*"
            name="name"
            required
          />

          <div className={s.holder}>
            <input
              type="email"
              placeholder="Ваш email*"
              name="email"
              required
            />
            <input
              type="tel"
              placeholder="Ваш телефон*"
              name="phone"
              required
            />
          </div>

          <textarea
            className={s.textarea}
            placeholder="Ваш вопрос*"
            name="question"
          ></textarea>

          <button className={s.submit} type="submit">
            ОТПРАВИТЬ
          </button>
        </form>
      </div>

      <img className={s.img} src="/lawyer.jpg" alt="broken" loading="lazy" />
    </section>
  );
};

export default Forma;
