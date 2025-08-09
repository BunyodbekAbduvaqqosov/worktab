import React from "react";

export default function CommentsCard({ calm, imgNow }) {
  return (
    <>
      <div className="col-xl-4 col-md-6 col-12 d-flex flex-column justify-content-between">
        <div className="d-flex align-items-center">
          <img className="img-fluid img" src={imgNow} alt="" />
          <h6 className="ps-3">{calm}</h6>
        </div>
        <h5 className="calm py-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing <br />
          elit. Aliquam sed leo at hendrerit dictum diam, enim. <br />
          Dolor in imperdiet ultrices mauris. Est vitae vulputate <br />
          est nec cras. Turpis nunc ornare nulla neque, <br />
          interdum. At pharetra consectetur nec est convallis...
        </h5>
        <button className="buttonlar  rounded-5 py-1">Посмотреть</button>
      </div>
    </>
  );
}
