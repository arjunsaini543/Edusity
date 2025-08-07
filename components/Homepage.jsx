import Hero from "./Herosection";
import Title from "./Title";
import Programe from "./Programs";
import About from "./About";
import Campus from "./Campus";
import Feedback from "./Feedback";
import Contact from "./Contact";
import VideoPlayer from "./Videoplayer";
const HomePage = ({ setPlaystate }) => (
  <>
    <Hero />
    <Title subtitle="Our Programs" Title="What we offer" />
    <div className="container">
      <Programe />
    </div>
    <About setPlaystate={setPlaystate} />
    <Campus />
    <Feedback />
    <Contact />
    <VideoPlayer />
  </>
);
export default HomePage;
