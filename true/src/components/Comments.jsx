import React from "react";
import CommentsCard from "./CommentsCard";
function Comments() {
  return (
    <>
      <div className="Izohlar">
        <div className="container">
          <h3>Актуальные ворки</h3>
          <div className="row gy-4">
            <CommentsCard
              calm="Сделать дизайн интернет-магазина"
              imgNow="./img/odam.png"
            />

            <CommentsCard
              calm="Верстка landing page"
              imgNow="./img/Ellipse 54-3.png"
            />

            <CommentsCard
              calm="Сделать дизайн сайта-каталога и посадить на какой нибудь ко..."
              imgNow="./img/Ellipse 54-4.png"
            />

            <CommentsCard
              calm="Продвижение instagram "
              imgNow="./img/Ellipse 54-1.png"
            />

            <CommentsCard
              calm="Срочно! Нужен веб дизайнер!"
              imgNow="./img/Ellipse 54-2.png"
            />
            <div className="col-xl-4 col-md-6 col-12">
              <button className="buttonslar rounded-5 border">
                Смотреть все ворки
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Comments;
