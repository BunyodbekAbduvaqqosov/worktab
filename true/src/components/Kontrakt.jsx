import React from "react";
import Kontraktcard from "./Kontraktcard";
function Kontrakt() {
  return (
    <>
      <div className="kontrakt img-fluid py-5 ">
        <div className="container">
          <h3 className="text-light  py-2 pt-5">Как WorkTap помогает бизнесу?</h3>
          <div className="row">
            <Kontraktcard
              imageNews="./img/plastic.svg"
              textPlastic="Оплачивайте с р/с или карты компании"
            />
            <Kontraktcard
              imageNews="./img/money.svg"
              textPlastic="Экономьте до 87% бюджета на фрилансе"
            />
            <Kontraktcard
              imageNews="./img/ocklock.png"
              textPlastic="Экономьте до 75% времени на решении фриланс задач"
            />
            <h3 className="text-light  py-2 pt-5">Как WorkTap помогает бизнесу?</h3>

            <button className="col-sm-2 col-6 py-2 pt-3 border mt-4 rounded-5 px-3 textbg"><h5 className="text-light">Начать!</h5></button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Kontrakt;
