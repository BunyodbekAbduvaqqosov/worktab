import React from 'react'

function Navbar() {
  return (
    <>
    <div className="navbar">
      <div className="container align-items-center pt-4">
        <div className="d-flex align-items-center gap-2 m-md-0 m-auto">
          <img className="img-fluid" src="./img/111536424 (1).png" alt="" />
          <h3 className="fs-1 fw-bold">worktap</h3>
        </div>
        <ul className="ul-lar d-flex flex-wrap gap-4 align-items-center">
          <li className="nav-item"><a href="#!" className="nav-link">Биржа</a></li>
          <li className="nav-item"><a href="#!" className="nav-link">Ворки</a></li>
          <li className="nav-item"><a href="#!" className="nav-link">Конкурсы</a></li>
          <li className="nav-item">
            <a href="#!" className="nav-link">Создать ворк</a>
          </li>
          <li className="nav-item">
            <a href="#!" className="nav-link">Создать заказ</a>
          </li>
        </ul>
        <div className="buttons m-xl-0 m-auto">
          <button className="button rounded-5 py-2 px-5 fs-5 fw-bold border">
            Регистрация
          </button>
          <button className="button rounded-5 py-2 px-5 fs-5 fw-bold border">
            Войти
          </button>
        </div>
      </div>
    </div>
    </>
  )
}

export default Navbar