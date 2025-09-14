import { useState } from 'react';
import '../../theme/scss/sloiOne.scss';
import { AboutUs } from './AbouUS';
import ProductCardPage from './ProductCardPage';
import { ForYou } from './ForYou';
import { Faq } from './Faq';



export function Sloi() {

    const slides = [
  { id: 1, title: 'С бассейном', image: '/pool.png' },
  { id: 2, title: 'Семейные и уютные', image: '/cozy.png' },
  { id: 3, title: 'Хиты продаж', image: '/bestseller.png' },
  { id: 4, title: 'Современные', image: '/modern.png' },
  { id: 5, title: 'Классика', image: '/classic.png' },
];
  const [startIndex, setStartIndex] = useState(0);

  const nextSlide = () => {
    setStartIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setStartIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const visibleSlides = [
    slides[startIndex],
    slides[(startIndex + 1) % slides.length],
    slides[(startIndex + 2) % slides.length],
  ];


    return (
        <div className="wrapperSloiOne">
            <div><img src="/v.png" alt="Логотип" /></div>
            <div className="textBlock">
                <div className='title'>Продажа коттеджей и домов в Гомеле</div>
                <div className='podtitle'>Найдите идеальный вариант сами или предоставьте это нам</div>
            </div>
        <div className="sliderBlock">
            <button className="arrow left" onClick={prevSlide}>‹</button>

        <div className="slidesContainer">
            {visibleSlides.map((slide) => (
            <div key={slide.id} className="slideCard">
                <img src={slide.image} alt={slide.title} />
                <p className='WhiteTitle'>{slide.title}</p>
            </div>
        ))}
        </div>

            <button className="arrow right" onClick={nextSlide}>›</button>
        </div>
        <AboutUs/>
        <ProductCardPage/>
        <ForYou/>
        <Faq/>
        </div>
    );
}