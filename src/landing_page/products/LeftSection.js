import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore
}) {
  return (
    <div className="container mt-5 p-4">
      <div className="row">
        <div className="col-6 p-3">
          <img src={imageURL} style={{marginLeft:"80px"}} />
        </div>
        <div className="col-6 mt-5 " style={{ maxWidth: "400px", margin: "0 auto", padding: "1rem",lineHeight: "1.8", marginRight:"70px" }}>
          <h4>{productName}</h4>
          <p>{productDescription}</p>
          <div>
            <a href={tryDemo} style={{textDecoration:"none"}}>Try demo <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
            <a href={learnMore} style={{marginLeft:"80px", textDecoration:"none"}}>Learn more <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
          </div>
          <div className="mt-4">
            {" "}
            <a href={googlePlay}>
              <img src="media/images/googleplayBadge.svg" />
            </a>
            <a href={appStore} style={{marginLeft:"50px"}}>
              <img src="media/images/appstoreBadge.svg" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
