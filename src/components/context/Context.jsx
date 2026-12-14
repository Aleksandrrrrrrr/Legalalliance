import axios from "axios";
import { Router } from "react-router-dom";
import Forma from "../Section2/Forma";
import Contact_us from "../../pages/Contact_us/Contact_us";

const Context = () => {
  const sendTelegramMessage = async (message) => {
    const sendMessage = `Name: ${message.inpName}
Email: ${message.inpEmail}
Title: ${message.inpTitle}
Description: ${message.textarea}`;

    const token = "6993984685:AAHZu4xgjsFNSfbivMv1uLs32vRV2SEitzM";
    const chatId = "-4581088866";
    const urlApi = `https://api.telegram.org/bot${token}/sendMessage`;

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
    <div>
      <button onClick={handleButtonClick}>Отправить</button>
    </div>
  );

  // ваш код
};
export default Context;
