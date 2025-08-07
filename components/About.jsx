import { useOutletContext } from "react-router-dom";
const About = () => {
  const { setPlaystate } = useOutletContext();
  return (
    <>
      <h1 className="abouth1">About Us</h1>
      <div className="container ">
        <div className="row ">
          <div className="aboutsection col ">
            <div className="aboutimages ">
              <img className="aboutimage " src="./about.jpeg" alt="" />
              <i
                class="abouticon fa-solid fa-circle-play"
                onClick={() => {
                  {
                    setPlaystate(true);
                  }
                }}
              ></i>
            </div>
            <div className="abouttext  ">
              <h6>ABOUT UNIVERSITY</h6>
              <h2>World Best Devloper</h2>
              <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Odit
                hic <br />
                dolore molestias quisquam et alias eum nisi officia mollitia{" "}
                <br /> rerum maiores vero libero numquam deserunt ea !
              </p>
              <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Odit
                hic <br />
                dolore molestias quisquam et alias eum nisi officia mollitia{" "}
                <br /> rerum maiores vero libero numquam deserunt ea !
              </p>
              <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Odit
                hic <br />
                dolore molestias quisquam et alias eum nisi officia mollitia{" "}
                <br /> rerum maiores vero libero numquam deserunt ea !
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default About;
