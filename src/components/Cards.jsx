import { useState, useRef, useEffect } from 'react';
import logo from '../assets/images/logo.svg';
import cardImg from '../assets/images/image.svg';
import { cards1 } from '../constans';
import { MdOutlineContentCopy } from "react-icons/md";
import { IoEyeOff } from "react-icons/io5";
import { FaEye } from "react-icons/fa";
const Card = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;

    const difference = touchStartX.current - touchEndX.current;
    if (difference > 5) {
      goNext();
    } else if (difference < -5) {
      goPrev();
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  const goNext = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === cards1.length - 1 ? 0 : prevIndex + 1
    );
  };

  const goPrev = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === 0 ? cards1.length - 1 : prevIndex - 1
    );
  };

  const goToIndex = (index) => {
    setActiveIndex(index);
  };

  useEffect(() => {
    const interval = setInterval(goNext, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-md mx-auto my-8 p-4">
      <div
        className={`relative overflow-hidden w-[311px] rounded-[26px] shadow-lg text-white py-5 px-7 h-[184px] transition-transform duration-500`}
        style={{
          backgroundImage: 'linear-gradient(-360deg, #EDFC74, #F5FFA8)',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          transformStyle: 'preserve-3d',
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onClick={() => setFlipped(!flipped)}
      >
        {cards1.map((card, index) => (
          <div
            key={card.id}
            className={`absolute inset-0 p-6 transition-opacity duration-500 ${
              index === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
            style={{ backfaceVisibility: 'hidden' }}
          >
       
            {!flipped && (
              <>
                <div className="flex justify-between items-start">
                  <img className="w-12" src={logo} alt="" />
                  <div className="text-[20px] text-[#272A32] font-bold">{card.amount}</div>
                </div>

                <div className="mt-5 flex items-center justify-between">
                  <div>
                    <img src={cardImg} alt="" />
                    <div className="text-[15px] flex items-center gap-x-1 text-[#272A32] font-bold">
                      <span>•••• •••• ••••</span>
                      <span>{card.number}</span></div>
                  </div>
                  <div className="flex flex-col justify-between mt-4">
                    <div className="text-[12px] text-[#272A32] font-medium">{card.valid}</div>
                    <p className="text-[#272A32] text-[15px] font-bold">{card.date}</p>
                  </div>
                </div>
                <p className="text-[#272A32] mt-3 text-[12px] font-medium">{card.name}</p>
              </>
            )}

      
              {flipped && (
  <div
    className="flex flex-col justify-center w-full h-full  rounded-xl"
    style={{
      transform: 'rotateY(180deg)',
    }}
  >
 
    <div className="flex items-center justify-between bg-gray-100 rounded-md px-3 py-2 mb-2">
      <span className="text-gray-800 font-medium tracking-wider">
        {card.number}
      </span>
      <button
        className="text-blue-500 text-sm"
        onClick={(e) => {
          e.stopPropagation(); 
          navigator.clipboard.writeText(card.number);
        }}
      >
        <MdOutlineContentCopy className='cursor-pointer'/>
      </button>
    </div>

    <div className="flex gap-2 mb-2">
      <div className="flex-1 bg-gray-100 rounded-md px-3 py-2">
        <span className="text-gray-700">{card.date}</span>
      </div>
      <div className="flex-1 bg-gray-100 rounded-md px-3 py-2 flex items-center justify-between">
        <span className="text-gray-700">
          {!card.showCVC ? card.cvc : "****"}
        </span>
        <button
          className="text-blue-500 text-sm cursor-pointer"
          onClick={(e) => {
            e.stopPropagation(); 
            card.showCVC = !card.showCVC; 
          }}
        >
          {card.showCVC ?<FaEye className='cursor-pointer'/> : <IoEyeOff className='cursor-pointer'/>}
        </button>
      </div>
    </div>

    <button
      className="text-blue-600 text-sm font-medium mt-2"
      onClick={(e) => {
        e.stopPropagation(); 
        setFlipped(false);
      }}
    >
      Скрыть реквизиты
    </button>
  </div>
)}

          </div>
        ))}
      </div>

      <div className="flex justify-center mt-4 space-x-2">
        {cards1.map((_, index) => (
          <button
            key={index}
            className={`w-2 h-2 rounded-full ${
              index === activeIndex
                ? 'bg-[#EDFC74] w-2.5 h-2.5 -translate-y-[2px]'
                : 'bg-gray-300'
            }`}
            onClick={() => goToIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Card;
