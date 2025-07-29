import React from "react";

function RightSection({
  imageURL,
  productName,
  ProductDescription,
  learnMore,
}) {
  return (
    <div className="container">
      <div className="row">
        <div
          className="col-6 mt-5 "
          style={{
            maxWidth: "400px",
            margin: "0 auto",
            padding: "1rem",
            lineHeight: "1.8",
            marginRight: "70px",
          }}
        >
          <h4>{productName}</h4>
          <p>{ProductDescription}</p>
          <div>
            <a
              href={learnMore}
              style={{ textDecoration: "none" }}
            >
              Learn more{" "}
              <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>

        <div className="col-6 p-3">
          <img src={imageURL} style={{ marginLeft: "80px" }} />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
