import { useRef } from "react";

const VideoPlayer = ({ playState, setPlaystate }) => {
  const player = useRef(null);
  const closeplayer = (e) => {
    if (e.target === player.current) {
      setPlaystate(false);
    }
  };
  return (
    <div
      className={`videoplayer ${playState ? "" : "hide"}`}
      ref={player}
      onClick={closeplayer}
    >
      <video src="./video.mp4" autoPlay muted controls />
    </div>
  );
};

export default VideoPlayer;
