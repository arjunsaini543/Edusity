import { useState, useEffect } from "react";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import Navbar from "../components/Navbar";
import VideoPlayer from "../components/Videoplayer";
import "./App.css";
import { Outlet } from "react-router-dom";

function App() {
  const [playState, setPlaystate] = useState(false);
  const [loader, setLoader] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoader(false), 2000);
  }, []);

  if (loader) return <Loader />;

  return (
    <>
      <Navbar />
      <Outlet context={{ playState, setPlaystate }} />
      <Footer />
      <VideoPlayer playState={playState} setPlaystate={setPlaystate} />
    </>
  );
}

export default App;
