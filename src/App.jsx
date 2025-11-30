import React from 'react';
import './normalize.css';
import './styles.css';
import Header from './components/Header';
import Carousel from './components/Carousel';
import Listings from './components/Listings';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />
      <Carousel />
      <Listings />
      <Newsletter />
      <Footer />
    </>
  );
}

export default App;
