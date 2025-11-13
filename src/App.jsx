import "./App.css";
import { FaCameraRetro, FaBars } from "react-icons/fa";
import { BsBag } from "react-icons/bs";
import { MdArrowDropDown } from "react-icons/md";

import { IoCloseSharp } from "react-icons/io5";
import { useState } from "react";
function App() {
  const [toggle, setToggle] = useState(true);
  return (
    <>
      <div className="header-main">
        <div className="header-info">
          <div className="header-camera">
            <FaCameraRetro className="icon-camera" />
            <span>monogram</span>
          </div>

          <nav>
            <ul
              className="header-list"
              style={{ left: toggle ? "-9999px" : "0" }}
            >
              <li>how it works</li>
              <li>workflows</li>
              <li>download</li>
              <li>blog</li>
              <li>support</li>
              <li>shop</li>
              <li className="list-items">
                <BsBag />
                usd
                <MdArrowDropDown />
              </li>
            </ul>
            <div
              className="close-icons"
              style={{ right: toggle ? "-40px" : "20px" }}
            >
              <IoCloseSharp onClick={() => setToggle(!toggle)} />
            </div>
          </nav>

          <div className="icon-bar">
            <FaBars onClick={() => setToggle(!toggle)} />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
