import React from "react";
import "./testimonials.css";
import { assets } from "../../assets/assets/assets";
import { useRef } from "react";

let tx = 0;
const Testimonials = () => {
  const Translate = useRef();

  const slideForward=()=> {
    if (tx > -50) {
      tx -= 25;
    }
    Translate.current.style.transform = `translateX(${tx}%)`;
  }
  const slideBackward = () => {
    if (tx < 0) {
      tx += 25;
    }
    Translate.current.style.transform = `translateX(${tx}%)`;
  };
  return (
    <div className="testimonials">
      <img
        src={assets.next_icon}
        alt=""
        className="next-btn"
        onClick={slideForward}
      />
      <img
        src={assets.back_icon}
        alt=""
        className="back-btn"
        onClick={slideBackward}
      />
      <div className="slider">
        <ul ref={Translate}>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={assets.user_1} alt="" className="user-img" />
                <div>
                  <h3>William Jackson</h3>
                  <span>Edusity,USA</span>
                </div>
                <p>
                  Choosing to pursue my degree at Edusity was one of the best
                  decision I've ever made. The supportive community ,
                  state-of-the-art facilities, and commitement to academic
                  excellence have truly exceeded my expectations.
                </p>
              </div>
            </div>
          </li>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={assets.user_2} alt="" className="user-img" />
                <div>
                  <h3>William Jackson</h3>
                  <span>Edusity,USA</span>
                </div>
                <p>
                  Choosing to pursue my degree at Edusity was one of the best
                  decision I've ever made. The supportive community ,
                  state-of-the-art facilities, and commitement to academic
                  excellence have truly exceeded my expectations.
                </p>
              </div>
            </div>
          </li>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={assets.user_3} alt="" className="user-img" />
                <div>
                  <h3>William Jackson</h3>
                  <span>Edusity,USA</span>
                </div>
                <p>
                  Choosing to pursue my degree at Edusity was one of the best
                  decision I've ever made. The supportive community ,
                  state-of-the-art facilities, and commitement to academic
                  excellence have truly exceeded my expectations.
                </p>
              </div>
            </div>
          </li>
          <li>
            <div className="slide">
              <div className="user-info">
                <img src={assets.user_4} alt="" className="user-img" />
                <div>
                  <h3>William Jackson</h3>
                  <span>Edusity,USA</span>
                </div>
                <p>
                  Choosing to pursue my degree at Edusity was one of the best
                  decision I've ever made. The supportive community ,
                  state-of-the-art facilities, and commitement to academic
                  excellence have truly exceeded my expectations.
                </p>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Testimonials;
