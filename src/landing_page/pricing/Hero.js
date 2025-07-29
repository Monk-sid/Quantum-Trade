import React from "react";

function Hero() {
  const logoStyle ={
    width: "235px",
    height: "auto",
    marginBottom: "15px",
  };
  return (
    <div className="container">
      <div className="row p-5 mt-5 text-center">
        <h3>Charges</h3>
        <p className="text-muted mb-5" style={{ fontSize: "22px" }}>
          List of all charges and taxes
        </p>
      </div>

      <div className="row p-5 mt-5">
        <div className="col-4 text-center">
          <img src="media/images/pricingEquity.svg" style={logoStyle} />
          <h3>Free equity delivery</h3>
          <p>
            All equity delivery investments (NSE, BSE), are <br/> absolutely free — ₹
            0 brokerage.
          </p>
        </div>

        <div className="col-4 text-center">
          <img src="media/images/other-trades.svg" style={logoStyle}/>
          <h3>Intraday and F&O trades</h3>
          <p>
            Flat ₹ 20 or 0.03% (whichever is lower) per executed <br/> order on
            intraday trades across equity, currency, and <br/>commodity trades. Flat
            ₹20 on all option trades.
          </p>
        </div>

        <div className="col-4 text-center">
          <img src="media/images/pricingEquity.svg" style={logoStyle}/>
          <h3>Free direct MF</h3>
          <p>
            All direct mutual fund investments are absolutely <br/>free — ₹ 0 commissions & DP charges.
          </p>
        </div>
      </div>

      <div className="row text-center p-5 mt-5">
        <h1 className="mt-5 fs-1">Open a Zerodha account</h1>
        <p className="text-muted">
          Modern platform and apps , <i class="fa fa-inr" aria-hidden="true"></i> 0 investments , and flat <i class="fa fa-inr" aria-hidden="true"></i> 20 intraday and F&O trades.
        </p>
        <button
          className="p-2 btn btn-primary fs-5 mt-5"
          style={{ width: "20%", margin: "0 auto" ,}}
        >
          Sign up Now
        </button>
      </div>
    </div>
  );
}

export default Hero;
