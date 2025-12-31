import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "../src/styles/Slider.css";

const Slider = () => {
  return (
    <div className="slider-container">
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        loop={true}
        className="mySwiper"
      >
        <SwiperSlide>
          <img src="/images/banner1.jpg" alt="Slide 1" className="slider-image" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="/images/banner2.jpg" alt="Slide 2" className="slider-image" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="/images/banner3.jpg" alt="Slide 3" className="slider-image" />
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Slider;
