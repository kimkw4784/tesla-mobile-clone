import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="nanum-gothic-regular">
      <ul>
        <li>Tesla &copy; {currentYear}</li>
        <li>개인정보처리방침</li>
        <li>법적 고지</li>
        <li>이용 약관</li>
        <li>문의하기</li>
        <li>새 소식</li>
        <li>위치</li>
      </ul>
    </footer>
  );
};

export default Footer;
