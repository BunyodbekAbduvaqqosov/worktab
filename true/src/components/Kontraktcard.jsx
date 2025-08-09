import React from 'react'

export default function Kontraktcard({imageNews,textPlastic}) {
  return (
    <>
   <div className="col-12">
    <div className="plastic   text-bg-light rounded-4 mt-4 d-flex align-items-center ">
         <img className="img-names align-items-center ms-3" src={imageNews} alt="" />
         <p className="align-items-center ms-4 mt-3">{textPlastic}</p>
    </div> 
   </div>
    </>
  )
}
