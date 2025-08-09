import React from 'react'

export default function PriceCards({imgSnow,narxi,texts}) {
  return (
    <>
      <div className="col-lg-4 col-sm-6 col-12 pt-5">
        <div className="imgsning">
            <img src={imgSnow} alt="" />
            <h5>{narxi}</h5>
            <p className="textning">{texts}</p>
        </div>
      </div>
    </>
  )
}
