import React from 'react'
import PriceCards from "./PriceCards"
function Price() {
  return (
    <>
          <div className="Narxi my-5">
            <div className="container">
                <h3 className='pt-5'>Как решать задачи на WorkTap?</h3>
                <p>Идеально подходит для бизнеса и частных лиц</p>
                <div className="row justify-content-around">
                    <PriceCards
                        imgSnow="img/dasturchi.png"
                        narxi="Выберите услугу"
                        texts="В супермаркете WorkTap представлен широкий выбор услуг от квалифицированных специалистов."
                    />
                                        <PriceCards
                        imgSnow="img/oling.svg"
                        narxi="Оплатите"
                        texts="Деньги будут перечислены продавцу после того, как он выполнит работу, и вы её одобрите. "
                    />
                                        <PriceCards
                        imgSnow="img/files.svg"
                        narxi="Получите результат"
                        texts="Наш супермаркет гарантирует вам возврат средств в полном объёме в случае невыполнения заказа."
                    />
                </div>
            </div>
          </div>
    </>
  )
}

export default Price