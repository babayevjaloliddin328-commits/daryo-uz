import React from "react";
import "./App.css";

function App() {
  return (
    <div className="App">
      <div className="top-line">
        <span>Yangiliklar</span>
        <span>O‘zbekiston</span>
        <span>Dunyo</span>
        <span>Sport</span>
        <span>Iqtisod</span>
        <span>Madaniyat</span>
        <span>Texnologiya</span>
      </div>

      <header className="header">
        <div className="brand">Daryo<span>.uz</span></div>
        <div className="header-actions">
          <input type="text" placeholder="Yangiliklarni izlash" />
          <button>Qidirish</button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-left">
          <span className="hero-tag">Tezkor</span>
          <h1>Daryo.uz uslubida oddiy yangiliklar sahifasi</h1>
          <p>O‘zbekiston va dunyo voqealarini real fotosuratlar va sodda sahifa bilan ko‘ring.</p>
          <button>So‘nggi yangiliklar</button>
        </div>
        <div className="hero-right">
          <img src="https://data.daryo.uz/media/2026/07/04/1783156677902044863_photo_2026-07-04_14-14-27.jpg" alt="Sergeli energiya markazi" />
        </div>
      </section>

      <main className="main-content">
        <section className="news-list">
          <article className="news-card">
            <span className="category blue">Siyosat</span>
            <img src="https://data.daryo.uz/media/2026/07/04/1783152344625505351_photo_2026-07-04_11-40-00.jpg" alt="Prezident ko‘rdi" />
            <h2>Sergelida yangi energiya markazi ishga tushdi</h2>
            <p>Shavkat Mirziyoyev Sergeli tumanidagi yangi loyihalar bilan tanishdi, infratuzilma yangilandi.</p>
          </article>

          <article className="news-card">
            <span className="category red">Iqtisod</span>
            <img src="https://data.daryo.uz/media/2026/07/04/1783147183551949304_00.jpg" alt="Bozor narxlari" />
            <h2>Bozor narxlari pasaymoqda</h2>
            <p>Mahsulot va xizmatlarda yangi tendensiya. Narxlar biroz barqarorlashmoqda.</p>
          </article>

          <article className="news-card">
            <span className="category green">Jamiyat</span>
            <img src="https://data.daryo.uz/media/2026/07/03/1783098007644840692_munoj.png" alt="Sug'urta kompaniyasi" />
            <h2>Yangi sug‘urta loyihasi shahar aholisi uchun</h2>
            <p>“KAFOLAT” sug‘urta kompaniyasi yangi xizmat va ishonchni taklif qiladi.</p>
          </article>

          <article className="news-card">
            <span className="category orange">Dunyo</span>
            <img src="https://data.daryo.uz/media/2026/07/04/1783137174524265873_photo_2026-07-04_08-52-19.jpg" alt="Avtohalokat" />
            <h2>Qashqadaryoda yirik avtohalokat</h2>
            <p>Yuk mashinasi 9 ta avtomobilni urib ketdi, hodisa joyiga tez yordam yetib bordi.</p>
          </article>
        </section>

        <aside className="sidebar">
          <div className="sidebar-box">
            <h3>Eng so'nggi</h3>
            <ul>
              <li>Sergelida yangi energiya markazi ochildi</li>
              <li>Bozor narxlari pasaymoqda</li>
              <li>Yangi sug‘urta xizmatlari taqdim etildi</li>
              <li>Toshkentda avtohalokat</li>
            </ul>
          </div>

          <div className="sidebar-box">
            <h3>Tezkor ma'lumot</h3>
            <p>Daryo.uz sahifasiga o'xshash dizayn, soya va toza tipografiya bilan ishlangan.</p>
          </div>

          <div className="sidebar-box small-card">
            <h3>Ko‘p o‘qilgan</h3>
            <p>Mahalliy va xalqaro yangiliklar har soat yangilanadi.</p>
          </div>
        </aside>
      </main>

      <footer className="footer">
        <p>Sayt Daryo.uz stylingiga yaqin qilib tuzilgan. Rasmlar Daryo.uz sahifasidan olindi.</p>
      </footer>
    </div>
  );
}

export default App;
