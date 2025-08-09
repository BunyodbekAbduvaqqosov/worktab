import React from 'react'

export default function IzohlarCard({imgNew, ismi,kasbiy, bal , yulduzi}) {
  return (
    <>
 
               <div className="col-xl-4 col-md-6 col-12  pt-5 gy-4">
                <div className="imgs d-sm-flex d-block justify-content-sm-start justify-content-center">
                      <div className="insoni">
                        <img className="imgni" src={imgNew} alt="" />
                      </div>
                     <div className="haqida ps-4 pt-4">
                         <h6 className="text-dark name">{ismi}</h6>
                         <h6 className="kasbi">{kasbiy}</h6>
                         <h6 className="text-dark ball">{bal}</h6>
                         <img src={yulduzi} alt="" />
                     </div>
                     </div>
                    <div className=" butslarni pt-4">
                         <button className="buttos  rounded-5 py-1 px-5">Написать</button>
                    </div>
               </div>
    </>
  )
}
