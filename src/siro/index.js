import React from "react";
import "./siro.scss";
import Siro1 from "../assert/image/siro.svg";
import Siro2 from "../assert/image/siro1.svg";
import Video from "../assert/video/video1.mp4";
import Video1 from "../assert/video/video2.mp4";
import Video2 from "../assert/video/video3.mp4";
import Logo from "../assert/image/logo.svg";
import Logo1 from "../assert/image/logo1.svg";
import True from "../assert/image/true.svg";
import Img from "../assert/image/img.webp";
import Img1 from "../assert/image/img2.webp";
import Img2 from "../assert/image/img3.webp";
import Img3 from "../assert/image/img4.webp";
import Img4 from "../assert/image/img5.webp";
import Img5 from "../assert/image/img6.webp";
import Img6 from "../assert/image/img7.jpg";

export default function Siro() {
  return (
    <div>
       <div className="footerback">
        <div className="footercontainer">
          <div className="footerflex">
            <div>
              <p className="footerp">Hotels</p>
            </div>
            <div>
              <p className="footerp">Our Philosophy</p>
            </div>
            <div>
              <p className="footerp">The Journal</p>
            </div>
            <div className="footerflex1">
              <div>
                <p className="footerp">Our App</p>
              </div>
              <div>
                <img width="120px" height="32px" src={Siro1} alt="" />
              </div>
              <div className="footerflex2">
                <div>
                  <p className="footerp">Membership</p>
                </div>
                <div>
                  <p className="footerp">Stay Connected</p>
                </div>
                <div>
                  <p className="footerp">Contact Us</p>
                </div>
                <div>
                  <button className="footerbutton" type="Book">
                    BOOK
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> 
      {/* <div className="position">
        <div>
          <video
            className="video1"
            src={Video}
            width="100%"
            height=""
            autoPlay
            loop
            muted
          ></video>
           <div className="blur-div"> </div>
          <div className="text">
            <div className="animate__animated animate__backInUp wow" data-wow-offset="400">
              <p className="p">SIRO HOTELS</p>
              <h1>SIRO Boka Place, now open for bookings</h1>
              <p>
                Experience a haven of nature, adventure and wellbeing at this
                coastal SIRO destination, located in the heart of
                <p>Montenegro. Now taking bookings from Spring 2025.</p>{" "}
              </p>
              <div>
                <button className="button1" type="explore">
                  EXPLORE
                </button>
              </div>
            </div>
          </div>
        </div>
      </div> */}
      {/* <div className="position">
        <div>
          <video
            src={Video1}
            className="video1"
            width="100%"
            height="400px"
            autoPlay
            loop
            muted
          ></video>
        </div>
        <div className="text">
          <div  className="animate__animated animate__backInUp wow" data-wow-offset="400">
            <p >SIRO ONE ZA'ABEEL</p>
            <h1>The ultimate active lifestyle + business hotel</h1>
            <p>
              Stay in the heart of Dubai, steps away from Dubai World Trade
              Centre.
            </p>
            <div>
              <button className="button2" type="SUBMIT">
                EXPLORE
              </button>
            </div>
          </div>
        </div>
      </div> */}
      {/* <div className="position">
        <div>
          <img className="video1" src={Img} alt="" />
        </div>
        <div className="text">
          <div  className="animate__animated animate__backInUp wow" data-wow-offset="400">
            <p>SIRO Journal</p>
            <h1 style={{ margin: "0px 0px 20px 0px" }}>
              Travel hacks by Jeremy Jauncey
            </h1>
            <div>
              <button
                style={{ margin: "0px 0px 0px 180px" }}
                className="button3"
                type="explore"
              >
                READ MORE
              </button>
            </div>
          </div>
        </div>
      </div> */}
      {/* <div className="position">
        <div>
          {" "}
          <img src={Img1} className="video1" alt="" />{" "}
        </div>
        <div className="blur-div"> </div>
        <div className="text">
          <div  className="animate__animated animate__backInUp wow" data-wow-offset="200">
            <p>TEAM SIRO</p>
            <h1 style={{ margin: "0px 0px 20px 0px" }}>Powered by champions</h1>
            <p>
              Train, recover, and nourish your body with expert support while
              travelling. Every aspect of your SIRO hotel stay has{" "}
              <p>
                been designed with insight from Team SIRO, a group of
                world-class athletes and international wellbeing experts.
              </p>
            </p>
          </div>
        </div>
      </div> */}
      {/* <div className="position">
        <div>
          {" "}
          <video
            src={Video2}
            className="video1"
            alt=""
            autoPlay
            loop
            muted
          />{" "}
        </div>
        <div className="blur-div"> </div>
        <div className="text">
          <div  className="animate__animated animate__backInUp wow" data-wow-offset="200px">
            <p >UPCOMING HOTEL</p>
            <h1 style={{ margin: "0px 0px 20px 0px" }}>SIRO Roppongi, Tokyo</h1>
            <div>
              <button className="button4" type="submit">
                READ MORE
              </button>
            </div>
          </div>
        </div>
        <div>
          <img className="logo" src={Logo} alt="" />
        </div>
        <div>
          <img className="logo1" src={Logo1} alt="" />
        </div>
      </div> */}
      {/* <div className="secondcontainer">
        <div className="secondgrid">
          <div className="gridbox">
            <div className="grid-flex">
              <div>
                <img src={True} alt="" />
              </div>
              <h1 style={{ color: "#1c3532" }}>Become a SIRO member</h1>
              <p style={{ color: "#1c3532" }}>
                Join SIRO and unlock a range of exclusive{" "}
              </p>
              <p style={{ color: "#1c3532" }}>
                {" "}
                fitness, wellness and retail benefits.
              </p>
              <div>
                <button
                  className="button5"
                  style={{ color: "#1c3532" }}
                  type="submit"
                >
                  REGISTER NOW
                </button>
              </div>
            </div>
          </div>
          <div className="gridbox">
            <div className="grid-flex">
              <div>
                <img src={Siro2} alt="" />
              </div>
              <h1 style={{ color: "#1c3532" }}>The SIRO app</h1>
              <p style={{ color: "#1c3532" }}>
                Plan your stay and explore fitness{" "}
              </p>
              <p style={{ color: "#1c3532" }}>
                activities and recovery treatments with a tap.
              </p>
              <div>
                <button
                  className="button5"
                  style={{ color: "#1c3532" }}
                  type="submit"
                >
                  DOWNLOAD NOW
                </button>
              </div>
            </div>
          </div>
        </div>
      </div> */}
      {/* <div className="secondcontainer1">
        <div className="position">
          <div className="">
            <img
              width="100%"
              height="640px"
              style={{ borderRadius: "10px" }}
              src={Img2}
              alt=""
            />{" "}
          </div>
          <div className="blur-div" style={{ borderRadius: "10px" }}>
            {" "}
          </div>
          <div className="text1">
            <div className="animate__animated animate__fadeInLeft wow" data-wow-offset="200px">
              <h1>Stay connected</h1>
              <p>Subscribe to our newsletter to receive updates on</p>{" "}
              <p className="p1"> special events, offers, and more.</p>
              <div>
                <button className="footerbutton1" type="button">
                  SUBSCRIBE
                </button>
              </div>
              <p className="font12">
                By clicking submit, you are requesting to receive marketing
                communications <br></br> from Kerzner International. You agree
                to our Terms and Conditions and<br></br> confirm that you have
                read and understood the Privacy Policy.
              </p>
            </div>
          </div>
        </div>
      </div> */}

      {/* <div className="container5">
        <div className="fourgrid">
          <div>
            <img className="img3" src={Img3} alt="" />
            <p className="font14">UPCOMING HOTEL</p>
            <h4 className="font26">SIRO Roppongi, Tokyo</h4>
            <p className="font14">
              <a style={{ color: "black" }} href="blank">
                READ MORE
              </a>
            </p>
          </div>
          <div>
            <img className="img3" src={Img4} alt="" />
            <p className="font14">BUSINESS TRAVEL</p>
            <h4 className="font26">Travel hacks with Jeremy Jauncey</h4>
            <p className="font14">
              <a style={{ color: "black" }} href="blank">
                READ MORE
              </a>
            </p>
          </div>
          <div>
            <img className="img3" src={Img5} alt="" />
            <p className="font14">SIRO CAMPAIGN</p>
            <h4 className="font26">Dubai’s ultimate active lifestyle hotel</h4>
            <p className="font14">
              <a style={{ color: "black" }} href="blank">
                READ MORE
              </a>
            </p>
          </div>
        </div>
      </div> */}
      {/* <div className="secondcontainer1">
        <div className="position">
          <div className="">
            <img
              width="100%"
              height="640px"
              style={{ borderRadius: "10px" }}
              src={Img6}
              alt=""
            />{" "}
          </div>
          <div className="blur-div" style={{ borderRadius: "10px" }}>
            {" "}
          </div>
          <div className="text1">
            <div className="animate__animated animate__fadeInLeft wow" data-wow-offset="200px">
              <h1>
                A hotel by Kerzner <br></br> International
              </h1>
              <p>
                Kerzner International is a globally renowned leader <br></br> in
                the development and operation of destination <br></br> resorts,
                ultra-luxury hotels, and exclusive private <br></br> homes.
                Since 1993, Kerzner has expanded its iconic <br></br> brand
                collection to include One&Only, Atlantis, <br></br>SIRO, and
                Rare Finds.
              </p>
              <div>
                <button className="footerbutton2" type="button">
                  LEARN MORE
                </button>
              </div>
            </div>
          </div>
        </div>
      </div> */}
      {/* <div className="footerheader">
        <div className="footergrid">
          <div>
            <p className="border"></p>
            <p className="font20">Connect</p>
            <p className="footerp1">Instagram</p>
          </div>
          <div>
            <p className="border"></p>
            <p className="font20">News</p>
            <p className="footerp1">Media</p>
          </div>
          <div>
            <p className="border"></p>
            <p className="font20">Terms & Conditions</p>
            <p className="footerp1">Website Terms</p>
            <p className="footerp1">Global Privacy Policy</p>
            <p className="footerp1">Payment and Cancellation Policy</p>
          </div>
          <div>
            <p className="border"></p>
            <p className="font20">Kerzner</p>
            <p className="footerp1">Atlantis</p>
            <p className="footerp1">One&Only</p>
            <p className="footerp1">Rare Finds</p>
            <p className="footerp1">Careers</p>
          </div>
          <div>
            <p className="border"></p>
            <p className="font20">Stay Connected</p>
            <button className="footerbutton2" type="button">
              Sign Up Now
            </button>
          </div>
        </div>
   
      </div> */}

    </div>
  );
}
