import React from "react";

function Hero() {
  return (
    <div className="container-fluid" id="supportHero">
      <div className="p-5" id="supportWrapper">
        <h4>Support Portal</h4>
        <a href="">Track Ticket</a>
      </div>
      <div className="row p-3 m-3">
        <div className=" col-6 p-5 ">
          <h2 className="fs-3 mb-2">
            Search for an answer or browse help topics to create a ticket
          </h2>
          <input placeholder="Eg. how do I activate F&O"/>
          <div className="d-flex gap-3 flex-wrap">
            <a href="">Track account opening</a>
            <a href="">Track account acctivation</a>
            <a href="">Intraday margin</a>
            <a href="">Kite user manual</a>
          </div>
        </div>
        <div className=" col-6 p-5">
          <h2 className="fs-3">Featured</h2>
          <ol>
            <li style={{ lineHeight: 1.2 }}>
              <a href="">Current Takeover and Delisting - January 2024</a>
            </li>
            <li>
              <a href="">Latest Intraday Leverages - MIS & CO</a>
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}

export default Hero;
