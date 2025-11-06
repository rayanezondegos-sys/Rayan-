"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const cars = [
    {
      name: "Mercedes-AMG GT",
      tagline: "Born on the racetrack",
      description: "Experience pure driving dynamics with the Mercedes-AMG GT. A masterpiece of engineering that combines raw power with sophisticated luxury.",
      specs: ["577 HP", "0-60 mph in 3.5s", "Top Speed 198 mph"],
      gradient: "from-slate-900 via-slate-800 to-slate-900"
    },
    {
      name: "S-Class",
      tagline: "The best car in the world",
      description: "The epitome of luxury and innovation. The S-Class sets the standard for automotive excellence with cutting-edge technology and unparalleled comfort.",
      specs: ["429 HP", "Luxury Interior", "Advanced AI Assistant"],
      gradient: "from-zinc-900 via-zinc-800 to-zinc-900"
    },
    {
      name: "EQS",
      tagline: "Electric luxury redefined",
      description: "The future of luxury is electric. The EQS combines zero-emission driving with the legendary Mercedes-Benz luxury experience.",
      specs: ["516 HP", "478 miles range", "Hyperscreen Display"],
      gradient: "from-gray-900 via-gray-800 to-gray-900"
    },
    {
      name: "G-Class",
      tagline: "Stronger than time",
      description: "An icon of off-road capability meets modern luxury. The G-Class has been conquering terrain for over 40 years with unmistakable style.",
      specs: ["416 HP", "All-Terrain", "Iconic Design"],
      gradient: "from-neutral-900 via-neutral-800 to-neutral-900"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % cars.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + cars.length) % cars.length);
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Hero Section with Slideshow */}
      <section className="relative h-screen">
        {cars.map((car, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${car.gradient}`}>
              {/* Animated grid pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                  backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                                   linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                  backgroundSize: '50px 50px'
                }}></div>
              </div>
            </div>

            <div className="relative h-full flex items-center justify-center px-8">
              <div className={`text-center max-w-5xl transition-all duration-1000 delay-300 ${
                index === currentSlide && isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}>
                {/* Mercedes Star Logo */}
                <div className="mb-8 flex justify-center">
                  <div className="w-20 h-20 relative">
                    <svg viewBox="0 0 100 100" className="w-full h-full">
                      <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-50"/>
                      <path d="M50 10 L50 50 L80 75 M50 50 L20 75" stroke="currentColor" strokeWidth="2" fill="none"/>
                    </svg>
                  </div>
                </div>

                <h1 className="text-7xl md:text-9xl font-bold mb-4 tracking-tight">
                  {car.name}
                </h1>
                <p className="text-2xl md:text-3xl mb-8 text-gray-300 font-light tracking-wide">
                  {car.tagline}
                </p>
                <p className="text-lg md:text-xl mb-12 text-gray-400 max-w-3xl mx-auto leading-relaxed">
                  {car.description}
                </p>

                {/* Specs */}
                <div className="flex flex-wrap justify-center gap-8 mb-12">
                  {car.specs.map((spec, i) => (
                    <div key={i} className="text-center">
                      <div className="text-3xl font-bold text-white mb-1">{spec}</div>
                      <div className="w-16 h-0.5 bg-white mx-auto"></div>
                    </div>
                  ))}
                </div>

                <button className="bg-white text-black px-12 py-4 text-lg font-semibold hover:bg-gray-200 transition-all duration-300 tracking-wider">
                  EXPLORE
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-8 top-1/2 -translate-y-1/2 w-14 h-14 flex items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all duration-300 z-10"
          aria-label="Previous slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-8 top-1/2 -translate-y-1/2 w-14 h-14 flex items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all duration-300 z-10"
          aria-label="Next slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3 z-10">
          {cars.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-1 transition-all duration-300 ${
                index === currentSlide ? "w-12 bg-white" : "w-8 bg-white/40"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Heritage Section */}
      <section className="py-32 px-8 bg-gradient-to-b from-black to-zinc-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-6xl font-bold mb-8">Heritage</h2>
              <p className="text-xl text-gray-300 leading-relaxed mb-6">
                Since 1926, Mercedes-Benz has been synonymous with automotive excellence. 
                From inventing the first gasoline-powered car to pioneering safety innovations, 
                we've shaped the future of mobility.
              </p>
              <p className="text-xl text-gray-300 leading-relaxed">
                Our three-pointed star represents our ambition to motorize on land, sea, and air. 
                Today, it stands as a symbol of luxury, performance, and innovation worldwide.
              </p>
            </div>
            <div className="relative h-96 bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center">
              <div className="text-9xl font-bold text-white/5">1926</div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="1" className="opacity-30"/>
                    <path d="M50 10 L50 50 L80 75 M50 50 L20 75" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Innovation Section */}
      <section className="py-32 px-8 bg-zinc-900">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-6xl font-bold mb-20 text-center">Innovation</h2>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: "MBUX",
                subtitle: "Intelligent Interface",
                description: "Our revolutionary infotainment system learns your preferences and adapts to your needs with AI-powered voice control."
              },
              {
                title: "EQ Technology",
                subtitle: "Electric Future",
                description: "Leading the charge in electric mobility with cutting-edge battery technology and sustainable luxury."
              },
              {
                title: "Safety Systems",
                subtitle: "Protecting Lives",
                description: "Advanced driver assistance systems and autonomous driving technology that set industry standards."
              }
            ].map((item, index) => (
              <div key={index} className="group">
                <div className="bg-gradient-to-br from-zinc-800 to-zinc-900 p-8 h-full hover:from-zinc-700 hover:to-zinc-800 transition-all duration-500">
                  <div className="text-5xl font-bold mb-4 text-white/10 group-hover:text-white/20 transition-all duration-500">
                    0{index + 1}
                  </div>
                  <h3 className="text-3xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-400 mb-4 text-sm tracking-wider">{item.subtitle}</p>
                  <p className="text-gray-300 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Section */}
      <section className="py-32 px-8 bg-gradient-to-b from-zinc-900 to-black">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-6xl font-bold mb-12">Performance</h2>
          <p className="text-2xl text-gray-300 mb-20 max-w-3xl mx-auto">
            AMG - The driving performance brand from Mercedes-Benz
          </p>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { value: "800+", label: "Horsepower" },
              { value: "2.9s", label: "0-60 MPH" },
              { value: "200+", label: "Top Speed MPH" },
              { value: "50+", label: "AMG Models" }
            ].map((stat, index) => (
              <div key={index} className="p-8">
                <div className="text-6xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-gray-400 tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-8 bg-black border-t border-zinc-800">
        <div className="max-w-7xl mx-auto text-center">
          <div className="w-16 h-16 mx-auto mb-6">
            <svg viewBox="0 0 100 100" className="w-full h-full opacity-50">
              <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="1"/>
              <path d="M50 10 L50 50 L80 75 M50 50 L20 75" stroke="currentColor" strokeWidth="1.5" fill="none"/>
            </svg>
          </div>
          <p className="text-gray-500 text-sm tracking-wider">
            © 2025 Mercedes-Benz. The best or nothing.
          </p>
        </div>
      </footer>
    </div>
  );
}
