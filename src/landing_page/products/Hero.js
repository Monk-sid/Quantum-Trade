import React from "react";

function Hero() {
  return (
    <div className="container border-bottom mb-5 p-4">
      <div className="text-center mt-5 p-3 ">
        <h2 className="">Zerodha Products</h2>
        <h4 className="text-muted mt-4 fs-5">
          Sleek, modern, and intuitive trading platforms
        </h4>
        <p className="mt-4 mb-5 text-muted">
          Check out our{" "}
          <a href="#" style={{textDecoration: "none"}}>
            investment offerings {" "}
            <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </p>
      </div>
    </div>
  );
}

export default Hero;
