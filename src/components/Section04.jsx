import React from 'react';
import icon1Path from '../assets/icons/energy.svg';
import icon2Path from '../assets/icons/outlet.svg';

const Section04 = () => {
  return (
    <section id="sec04">
      <div className="sec04-image"></div>
      <div className="sec04-text">
        <div className="sec04-header">
          <h2 className="nanum-gothic-extrabold">충전</h2>
          <p className="section-subtitle">주변에서 이용 가능한 Tesla 수퍼차저 및 데스티네이션 차저 네트워크를 확인해 보세요.</p>
        </div>
        
        <div className="sec04-stats">
          <div className="stat-item">
            <div className="stat-value">
              <h2 className="nanum-gothic-extrabold">7,342</h2>
              <img src={icon1Path} alt="수퍼차저 번개 아이콘" />
            </div>
            <p className="stat-label">수퍼차저</p>
          </div>
          <div className="stat-item">
            <div className="stat-value">
              <h2 className="nanum-gothic-extrabold">711</h2>
              <img src={icon2Path} alt="수퍼차저 콘센트 아이콘" />
            </div>
            <p className="stat-label">데스티네이션 차저</p>
          </div>
        </div>
        
        <div className="btn-wrap">
          <button className="btn-black">충전 네트워크 보기</button>
          <button className="btn-white">자세히 알아보기</button>
        </div>
      </div>
    </section>
  );
};

export default Section04;
