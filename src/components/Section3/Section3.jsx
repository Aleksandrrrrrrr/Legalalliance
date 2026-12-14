import s from "./Section3.module.scss";
import CircularProgress from "../CircularProgress/CircularProgress";

const App = () => {
  return (
    <div className={s.container}>
      

      <div className={s.block}>
        <CircularProgress percentage={20} size={120} strokeWidth={10} />
        <p className={s.text}>СЛОЖНОСТЬ СУДЕБНЫХ РАЗБИРАТЕЛЬСТВ</p>
      </div>

      <div className={s.block}>
        <CircularProgress percentage={90} size={120} strokeWidth={10} />
        <p className={s.text}>УДОВЛЕТВОРЁННОСТЬ УСЛУГАМИ</p>
      </div>

      
    </div>
  );
};

export default App;
