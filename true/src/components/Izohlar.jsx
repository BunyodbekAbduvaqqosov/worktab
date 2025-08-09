import React from "react";
import IzohlarCard from "./IzohlarCard";
function Izohlar() {
  return (
    <>
      <div className="Comments">
        <div className="container">
          <h3 className="fs-1 fw-bolder pt-5 justify-content-around">Топ фрилансеров</h3>
          <div className="row justify-content-around flex-wrap text-sm-start text-center">
            <IzohlarCard
             imgNew="./img/Ellipse 54-1.png"
             ismi="Марина Королёва"
             kasbiy="Разработчик PHP  "
             bal="Выполено проектов: 65"
             yulduzi="./img/yulduz-1.png"
              />
               <IzohlarCard
             imgNew="./img/Ellipse 55.png"
             ismi="Семён Сергеев"
             kasbiy="Разработчик PHP  "
             bal="Выполено проектов: 65"
             yulduzi="./img/yulduz-2.png"
              />
               <IzohlarCard
             imgNew="./img/Ellipse 55-2.png"
             ismi="Ангелина Сорокина"
             kasbiy="Разработчик PHP  "
             bal="Выполено проектов: 65"
             yulduzi="./img/yulduz-3.png"
              />
               <IzohlarCard
             imgNew="./img/Ellipse 55-1.png"
             ismi="Никита Зайцев"
             kasbiy="Разработчик PHP  "
             bal="Выполено проектов: 65"
             yulduzi="./img/yulduz-4.png"
              />
               <IzohlarCard
             imgNew="./img/Ellipse 55-3.png"
             ismi="Наталья Захарова"
             kasbiy="Разработчик PHP  "
             bal="Выполено проектов: 65"
             yulduzi="./img/yulduz-5.png"
              />
            <div className="col-xl-4 col-md-6 col-12 gy-5">
              <button className="buttonslar rounded-5 border">
                Посмотреть всех ТОП фрилансеров
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Izohlar;
