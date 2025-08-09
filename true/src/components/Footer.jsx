import React from "react";

function Footer() {
  return (
    <div className="footer">
      <div className="container py-5">
        <div className="row d-flex justify-content-around py-3">
          <div className="col-lg-3 col-md-4 col-sm-6 col-12 text-sm-start text-center  ">
            <h3 className="fw-bolder py-4">Топ категории</h3>
            <p className="fw-normal">Тексты и переводы</p>
            <p className="fw-normal">Разработка</p>
            <p className="fw-normal">Дизайн</p>
            <p className="fw-normal">Аудио, видео монтаж</p>
            <p className="fw-normal">Соцсети и реклама</p>
            <p className="fw-normal">Бизнес и жизнь</p>
            <p className="fw-normal">SEO и оптимизация</p>
          </div>
          <div className="col-lg-3 col-md-4 col-sm-6 col-12 text-sm-start text-center">
            <h3 className="fw-bolder py-4">О Проекте</h3>
            <p className="fw-normal">О Нас</p>
            <p className="fw-normal"> Как Это Работает</p>
            <p className="fw-normal">Политика Приватности</p>
            <p className="fw-normal">Правила Пользования </p>
            <p className="fw-normal">Пресса о нас</p>
          </div>
          <div className="col-lg-3 col-md-4 col-sm-6 col-12 text-sm-start text-center">
            <h3 className="fw-bolder py-4">Поддержка</h3>
            <p className="fw-normal">Контакты</p>
            <p className="fw-normal">Политика Безопасности</p>
            <p className="fw-normal">FAQ</p>
          </div>
          <div className="col-lg-3 col-md-4 col-sm-6 col-12 text-sm-start text-center">
            <h3 className="fw-bolder py-4">Follow</h3>
            <div className="imgs d-sm-flex d-block mt-sm-0 mt-3 justify-content-around">
              <div>
                <img src="./img/facebook.svg" alt="" className="img-fluid" />
              </div>
            <div>
                  <img src="./img/twitter.svg" alt="" className="img-fluid" />
            </div>
             <div>
                 <img src="./img/instagramm.svg" alt="" className="img-fluid" />
             </div>
              <div>
                <img src="./img/ichida.svg" alt="" className="img-fluid" />
              </div>
            </div>
          </div>
        </div>
        <p className="text-center">Copyright @ 2021  |  WorkTap – Worktap.KZ. All Rights Reserved</p>
      </div>
    </div>
  );
}

export default Footer;
