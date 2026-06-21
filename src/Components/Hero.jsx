import React from "react";
import SlickSlider from "react-slick";
import Card from "./Card";
import FeaturedCards from "./FeaturedCards";

export default function Hero() {
  const images = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-LqIGutSNbKHdIPYGiJZPGvN6AUGwnnA9TidAk5YMLQ&s=10",
    "https://www.kindpng.com/picc/m/241-2413612_grocery-png-image-high-quality-indian-grocery-transparent.png",
    "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=2700/layout-engine/2026-01/Frame-1437256605-2-2.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdpw_zZLuLB6UQhHsJ8SoZZLZQNA-Oy7QDq_FtBMfpSw&s=10",
  ];

  const Slider = SlickSlider?.default || SlickSlider;
  console.log(typeof Slider);

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 1800,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    pauseOnHover: true,
  };

  return (
    <section className="w-full py-4 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <Slider {...settings}>
          {images.map((image, index) => (
            <div key={index}>
              <img
                src={image}
                alt={`Banner ${index + 1}`}
                className="w-full h-[250px] md:h-[350px] lg:h-[400px] object-cover rounded-2xl"
              />
            </div>
          ))}
        </Slider>
      </div>
      <FeaturedCards/>
    </section>
  );
}



