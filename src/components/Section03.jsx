import React from 'react';
import videoPath from '../assets/media/video.mp4';
const Section03 = () => {
  return (
    <section id="sec03">
      <video
        src={videoPath}
        controls={true}
        loop
        autoPlay
        muted
        playsInline
      ></video>
      <div className="sec03-content">
        <h2 className="nanum-gothic-extrabold">풀 셀프 드라이빙(감독형)</h2>
        <div className="btn-wrap">
          <button className="btn-blue">자세히보기</button>
        </div>
      </div>
    </section>
  );
};

export default Section03;
