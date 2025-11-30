import React, { useState, useEffect, useRef } from 'react';

const Carousel = () => {
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
    const trackRef = useRef(null);
    const slidesRef = useRef([]);

    // Array of image paths
    const images = [
        "/images/cropped.jpg",
        "/images/cropped (1).jpg",
        "/images/cropped (2).jpg",
        "/images/cropped (3).jpg",
        "/images/cropped (4).jpg"
    ];

    const slideWidth = useRef(0);

    useEffect(() => {
        if (trackRef.current && trackRef.current.children.length > 0) {
            slideWidth.current = trackRef.current.children[0].getBoundingClientRect().width;
            // Set initial positions
            Array.from(trackRef.current.children).forEach((slide, index) => {
                slide.style.left = slideWidth.current * index + 'px';
            });
        }
    }, []);

    const moveToSlide = (targetIndex) => {
        if (trackRef.current) {
            const targetSlide = trackRef.current.children[targetIndex];
            trackRef.current.style.transform = 'translateX(-' + targetSlide.style.left + ')';
            setCurrentSlideIndex(targetIndex);
        }
    };

    const handlePrev = () => {
        const prevIndex = currentSlideIndex - 1;
        if (prevIndex >= 0) {
            moveToSlide(prevIndex);
        }
    };

    const handleNext = () => {
        const nextIndex = currentSlideIndex + 1;
        if (nextIndex < images.length) {
            moveToSlide(nextIndex);
        }
    };

    const handleDotClick = (index) => {
        moveToSlide(index);
    };

    return (
        <div className="carousel">
            <button
                className={`carousel_button carousel_button--left ${currentSlideIndex === 0 ? 'is-hidden' : ''}`}
                onClick={handlePrev}
            >
                <img src="/images/left.svg" alt="" />
            </button>
            <div className="carousel_track-container">
                <ul className="carousel_track" ref={trackRef}>
                    {images.map((imgSrc, index) => (
                        <li
                            key={index}
                            className={`carousel_slide ${index === currentSlideIndex ? 'current-slide' : ''}`}
                            ref={el => slidesRef.current[index] = el}
                        >
                            <img className="carousel_image" src={imgSrc} alt="" />
                        </li>
                    ))}
                </ul>
            </div>
            <button
                className={`carousel_button carousel_button--right ${currentSlideIndex === images.length - 1 ? 'is-hidden' : ''}`}
                onClick={handleNext}
            >
                <img src="/images/right.svg" alt="" />
            </button>

            <div className="carousel_nav">
                {images.map((_, index) => (
                    <button
                        key={index}
                        className={`carousel_indicator ${index === currentSlideIndex ? 'current-slide' : ''}`}
                        onClick={() => handleDotClick(index)}
                    ></button>
                ))}
            </div>
        </div>
    );
};

export default Carousel;
