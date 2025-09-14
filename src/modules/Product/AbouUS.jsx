import '../../theme/scss/AboutUS.scss'; 

export function AboutUs() {
  return (
    <section className="aboutUs">
      <h2 className="aboutUs__title">О нас</h2>
      <div className="aboutUs__flex">
        <div className="aboutUs__item">
          <img src="/icon1.png" alt="Юр. лица" />
          <p>Работаем с юридическими и физическими лицами.</p>
        </div>
        <div className="aboutUs__item">
          <img src="/icon2.png" alt="Бесплатный подбор" />
          <p>Бесплатный подбор, честные консультации и открытость к сотрудничеству.</p>
        </div>
        <div className="aboutUs__item">
          <img src="/icon3.png" alt="Опыт" />
          <p>Работаем с 2014 года. Консультируем 30–40 человек в день, заключаем от 5 до 15 компаний в день. Помогли более 21 000 клиентам.</p>
        </div>
        <div className="aboutUs__item">
          <img src="/icon4.png" alt="Рейтинг" />
          <p>Средний рейтинг компании 4.9 из 5 (Avito, Google, Отзовик).</p>
        </div>
      </div>
    </section>
  );
}
