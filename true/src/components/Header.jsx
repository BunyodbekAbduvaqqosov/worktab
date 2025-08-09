import React from 'react'

function Header() {
  return (
    <>
         <div className="header">
      <h3 className="text-center d-xl-flex d-none">
        -------------------------------------------------------------------------------------------------------------------
      </h3>
      <div className="container">
        <div className="row pb-5">
          <div className="col-xl-6 col-12 pt-5 text-md-start text-center">
            <h4 className="display-6 fw-bolder">
              Покупайте фриланс-услуги <br />
              в <span className="ikkita">два клика</span>
            </h4>
            <h5 className="pt-4">
              Ворк — единица работы продавца, которую <br />
              можно купить как товар в магазине
            </h5>
            <div className="inputs d-flex pt-4">
              <input
                className="input py-2 rounded-4 border ps-2"
                placeholder="Что нужно сделать?"
                type=""
              />
              <button className="nayti px-4 rounded-5 border-0 py-2">Найти</button>
            </div>
            <p className="pt-4">Выберите рубрику, чтобы начать</p>
            <div className="uchsoz">
              <button className="buts border rounded-5 py-2 px-3 ms-3 mt-4">
                Тексты и переводы
              </button>
              <button className="buts border rounded-5 py-2 px-3 ms-3 mt-4">
                Разработка</button
              ><button className="buts border rounded-5 py-2 px-3 ms-3 mt-4">
                Дизайн
              </button>
            </div>
            <div className="uchsoz">
              <button className="buts border rounded-5 py-2 px-3 ms-3 mt-4">
                Аудио, видео монтаж
              </button>
              <button className="buts border rounded-5 py-2 px-3 ms-3 mt-4">
                SEO и оптимизация
              </button>
            </div>
            <div className="uchsoz">
              <button className="buts border rounded-5 py-2 px-3 ms-3 mt-4">
                Бизнес и жизнь
              </button>
              <button className="buts border rounded-5 py-2 px-3 ms-3 mt-4">
                Соцсети и реклама</button
              ><button className="buts border rounded-5 py-2 px-3 ms-3 mt-4">
                Все категории
              </button>
            </div>
          </div>
          <div className="col-xl-6 col-12 m-xl-0 m-auto">
            <img className="img-fluid" src="./img/boy.png" alt="" />
          </div>
        </div>
      </div>
    </div>
    <h3 className="text-center d-xl-flex d-none">
      -------------------------------------------------------------------------------------------------------------------
    </h3>
    </>
  )
}

export default Header