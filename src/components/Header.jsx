import React from 'react';

const Header = () => {
  return (
    <header className="nanum-gothic-regular">
      <nav className="nav-container">
        <p className="logo nanum-gothic-bold">TESLA</p>
        <div className="menu-icon nanum-gothic-bold">메뉴</div>
      </nav>
      <div className="hero-content">
        <div className="hero-title">
          <h2 className="nanum-gothic-extrabold text-white">Model 3</h2>
        </div>
        <div className="btn-wrap">
          <button className="btn-blue">주문하기</button>
          <button className="btn-white btn-glass">시승신청</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
