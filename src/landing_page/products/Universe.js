import React from "react";

function Universe() {
  const logoStyle = {
    width: "165px",
    height: "auto",
    marginBottom: "15px",
  };

  return (
    <div className="container center mt-5">
      <div className="text-center mb-5">
        <h4>The Zerodha Universe</h4>
        <p className="p-3">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
      </div>

      <div className="row text-center">
        <div className="col-md-4 mb-5">
          <img src="media/images/zerodhaFundhouse.png" style={logoStyle} />

          <p className="text-muted small">
            Our asset management venture <br/> that is creating simple and transparent
            index <br/> funds to help you save for your goals.
          </p>
        </div>

        <div className="col-4 mb-5">
          <img src="media/images/sensibullLogo.svg" style={logoStyle} />

          <p className="text-muted small">
            Options trading platform that lets you <br/>create strategies, analyze
            positions, and examine<br/> data points like open interest, FII/DII, and
            more.
          </p>
        </div>

        <div className="col-4 mb-5">
          <img src="media/images/tijori.svg" style={logoStyle} />

          <p className="text-muted small">
            Investment research platform <br/>that offers detailed insights on
            stocks,<br/> sectors, supply chains, and more.
          </p>
        </div>

        <div className="col-4 mb-5">
          <img src="media/images/streakLogo.png" style={logoStyle} />

          <p className="text-muted small">
            Systematic trading platform <br/>that allows you to create and backtest<br/>
            strategies without coding.
          </p>
        </div>

        <div className="col-4 mb-5">
          <img src="media/images/smallcaseLogo.png" style={logoStyle} />

          <p className="text-muted small">
            Thematic investing platform <br/>that helps you invest in diversified<br/>
            baskets of stocks on ETFs.
          </p>
        </div>

        <div className="col-4 mb-5">
          <img src="media/images/dittoLogo.png" style={logoStyle} />

          <p className="text-muted small">
            Personalized advice on life <br/>and health insurance. No spam<br/> and no
            mis-selling.
          </p>
        </div>
      </div>

      <div className="text-center mb-5">
        <button className="btn btn-primary px-4 py-2 fs-6">
          Sign up for free
        </button>
      </div>
    </div>
  );
}

export default Universe;
