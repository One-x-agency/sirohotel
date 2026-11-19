import React from "react";
import "./dubai.scss";
import Dlogo from "../assert/image/dlogo.svg";
import Video4 from "../assert/video/video4.mp4";
import Photo from "../assert/image/photo.jpg";
import Photo1 from "../assert/image/photo1.webp";
import Photo2 from "../assert/image/photo2.webp";
import Photo3 from "../assert/image/photo3.jpg";
import Photo4 from "../assert/image/photo4.webp";
import Photo5 from "../assert/image/photo5.webp";
import Video5 from "../assert/video/video5.mp4";
import Photo6 from "../assert/image/photo6.webp";
import Photo8 from "../assert/image/photo8.webp";
import True from "../assert/image/true.svg";
import Massage from "../assert/image/massge.svg";
import Photo9 from "../assert/image/photo9.jpg";

export default function Dubai() {
  return (
    <div>
       <div className="dback">
        <div className="dfirstflex">
          <div>
            <p className="font14">Back to SIRO</p>
          </div>
          <div>
            <p className="font14">Rooms + Suites</p>
          </div>
          <div>
            <p className="font14">Fitness + Recovery</p>
          </div>
          <div>
            <p className="font14">Nutrition</p>
          </div>
          <div>
            <p className="font14">Business Travel</p>
          </div>
          <div className="dsecondflex1">
            <div>
              <img src={Dlogo} alt="" />
              <p className="font12">ONE ZA’ABEEL . DUBAI</p>
            </div>
            <div className="dthirdflex">
              <p className="font14">Offers</p>
              <div>
                <p className="font14">Membership</p>
              </div>
              <div>
                <p className="font14">About Us</p>
              </div>
              <div>
                <button className="dbutton" type="button">
                  BOOK
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>  
     <div className="dfivecontainer">
        <div className="position">
        <div>







          
          <video
            src={Video4} playsInline
           className="video4"
            autoPlay
            loop
            muted
          >
            {" "}
          </video>
        </div>
        <div className="blur-div"></div>
        <div className="text">
          <div>
            <h1 className="dh1">Dubai's ultimate active lifestyle + business hotel</h1>
            <p className="dp">
              Learn more about what makes SIRO One Za'abeel the ideal choice
              when you're travelling to Dubai for business.
            </p>
          </div>
          \
          <div>
            <button className="button11" type="button">
              DISCOVER
            </button>
          </div>
        </div>
      </div> 
      </div>
        <div className="dsecondcontainer">
        <div className="dsecondh1p">
          <h1 className="dh1">Surrounded by Dubai’s iconic landmarks</h1>
          <p className="dp">
            SIRO One Za’abeel is located in the centre of Dubai, only steps from
            Dubai World Trade Centre and a 10-minute drive{" "}
          </p>
          <p className="dp">to Downtown Dubai, Dubai Mall and the iconic Burj Khalifa.</p>
          <div>
            <button className="dbutton1" type="button">
              LEARN MORE
            </button>
          </div>
        </div>
      </div>  
       <div className="photodiv">
        <img src={Photo} alt="" className="photo" />
      </div>  
        <div className="dthirdcontainer">
        <div className="dsecondh1p">
          <h1 className="dh1">Designed with business travel in mind</h1>
          <p className="dp">
            Experience a hotel designed to help you beat jet lag, with rooms and
            facilities that deliver the ultimate comfort and
          
          
            convenience. The perfect choice for your next business trip, we're
            only a quick drive from Dubai International
          
            Airport, DIFC, and right across the road from Dubai World Trade
            Centre.
          </p>
        </div>
        <div>
          <button className="dbutton2" type="button">
            EXPLORE ROOMS + SUITES
          </button>
        </div>
        <div className="photodiv">
          <img src={Photo1} alt="" className="photo" />
        </div>
      </div>  
        <div className="dfourcontainer">
        <div className="dposition">
          <div className="photodiv">
            <img src={Photo2} alt="" className="photo3" />
          </div>
          <div className="dtext">
            <div>
              <h1 className="dh11"> Dubai, Unlocked</h1>
              <p className="dp11">Discover top-rated restaurants, chic beach clubs,<br></br>
             revitalising wellness rituals and extraordinary desert<br></br>
             adventures with ROAM Dubai, a curated guide that<br></br>
              brings the best of the city to your fingertips.</p>
              <div>
                <button className="button" type="button">
                  EXPLORE
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>   
         <div className="dfourcontainer">
        <div className="dsecondh1p">
          <h1 className="dh1">The ultimate dining destination</h1>
          <p className="dp">
            SIRO One Za'abeel is connected to The Garden and The Link, the
            world's longest cantilever. Both are among Dubai's
          </p>
          <p className="dp">
            most popular dining destinations and offer a diverse selection of
            acclaimed restaurants by Michelin-starred chefs.
          </p>
        </div>
        <div>
          <button className="button15" type="button">
            EXPLORE THE LINK
          </button>
        </div>
      </div>  
        <div className="dfourcontainer">
        <div className="dgrid">
          <div className="photodiv">
            <img className="photo4" src={Photo3} alt="" />
            <h4 className="h4">Arrazuna</h4>
            <p className="p">
              Developed by acclaimed Chef Mehmet Gürs, thisreimagined
              food hall and marketplace celebrates the vibrant cuisines
              of Turkey, the Middle East and the Arabian Peninsula.
            </p>
            <div>
              <button className="dbuttonbox" type="button">
                RESERVE
              </button>
            </div>
          </div>
          <div className="photodiv">
            <img className="photo4" src={Photo4} alt="" />
            <h4 className="h4">Tapasake</h4>
            <p className="p">
              Overlooking the UAE’s longest suspended infinity<br></br> pool and
              iconic skyline views, Tapasake serves a<br></br> fusion of South
              American and Japanese-inspired <br></br>Nikkei cuisine and
              cocktails.
            </p>
            <div>
              <button className="dbuttonbox" type="button">
                RESERVE
              </button>
            </div>
          </div>
          <div className="photodiv">
            <img className="photo4" src={Photo5} alt="" />
            <h4 className="h4">La Dame De Pic</h4>
            <p className="p">
              La Dame de Pic by Michelin-starred Chef Anne-Sophie<br></br> Pic
              delivers modern French sensibilities and innovative<br></br>{" "}
              flavour pairings.
            </p>
            <div>
              <button className="dbuttonbox" type="button">
                RESERVE
              </button>
            </div>
          </div>
        </div>
      </div>  
      <div className="fiveback">
         <div className="dfourcontainer">
          <div>
            <h1 className="fivebackh3">The world’s best gym in a hotel</h1>
            <p className="fivebackh1">
              Discover a one-stop wellbeing destination just steps from your
              room. With nearly 2,000 sqm of world-class fitness
              
              and recovery facilities, SIRO One Za'abeel has everything you need
              to work out, unwind and focus on self-care
            
          under one roof.
            </p>
            
            <div>
              <button className="button16" type="button">
                EXPLORE FITNESS + RECOVERY
              </button>
            </div>
          </div>
        </div> 
         <div className="dfourcontainer1">
          <div className="photodiv">
            <video playsInline
              src={Video5}
            className="video5"
              autoPlay
              loop
              muted
            ></video>
          </div>
        </div> 
      </div>  
        <div className="dfourcontainer">
        <div>
          <h1 className="fivebackh11">A tailored nutrition experience</h1>
          <p className="fivebackh2">
            SIRO One Za’abeel offers a modular dining concept, allowing you to
            personalise every meal to support your lifestyle <br></br> while
            travelling. We also provide in-house consultations with our
            Nutritionist for those seeking expert dietary <br></br>guidance.
          </p>
          <button className="button17" type="button">
            EXPLORE NUTRITION{" "}
          </button>
        </div>
        <div className="grid2">
          <div className="photodiv">
            <img
              src={Photo6}
              alt=""
              className="photo6"
            />
          </div>
          <div className="photodiv">
            <img
              src={Photo8}
              alt=""
            className="Photo8"
            />
          </div>
        </div>
      </div>  
       <div className="dfourcontainer">
        <div className="grid3">
          <div>
            <img src={True} alt="" style={{ margin: "0px 0px 0px 140px" }} />
            <div>
              <h1>Become a SIRO member</h1>
              <p className="gridp">
                Join SIRO and unlock a range of exclusive <br></br> fitness,
                wellness and retail benefits.
              </p>
            </div>
            <div>
              <button className="button12" type="button">
                REGISTER NOW
              </button>
            </div>
          </div>
          <div>
            <img src={Massage} alt="" style={{ margin: "0px 0px 0px 140px" }} />
            <div>
              <h1 className="gridp">Stay connected</h1>
              <p className="gridp">
                Subscribe to our newsletter to receive updates <br></br> on
                special events, offers, and more at SIRO <br></br>One Za'abeel.
              </p>
            </div>
            <div>
              <button className="button12" type="button">
                REGISTER NOW
              </button>
            </div>
          </div>
        </div>
      </div>  
       <div className="dfourcontainer">
        <div className="dposition">
          <div>
            <img
              src={Photo9}
              alt=""
             className="photo9"
            />
          </div>
          <div className="blur-div"></div>
          <div className="dtext">
            <h1>
              A hotel by Kerzner <br></br> International
            </h1>
            <p>
              Kerzner International is a globally renowned leader <br></br> in the
              development and operation of destination<br></br> resorts, ultra-luxury
              hotels, and exclusive private<br></br> homes. Since 1993, Kerzner has
              expanded its iconic<br></br> brand collection to include One&Only,
              Atlantis,<br></br> SIRO, and Rare Finds.
            </p>
            <div>
              <button className="button" type="button">LEARN MORE</button>
            </div>
          </div>
        </div>
      </div>  
         <div className="footerheader">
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
    </div>  
    </div>
  );
}
