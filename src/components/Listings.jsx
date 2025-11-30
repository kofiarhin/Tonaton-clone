import React from 'react';

const ListingItem = ({ boxClass, heading, size, description, price }) => {
    return (
        <a href="#">
            <li className="listing">
                <div className="image-wrapper">
                    <div className={`box ${boxClass}`}></div>
                </div>
                <div className="info">
                    <span className="heading">{heading}</span>
                    <span className="size">{size}</span>
                    <span className="description">{description}</span>
                    <span className="price">{price}</span>
                </div>
            </li>
        </a>
    );
};

const Listings = () => {
    const listings = [
        { boxClass: "one", heading: "4 bedroom storey building for sale", size: "Rooms are en-suite", description: "Dansoman, Greater-Accra", price: "GH₵ 250,000" },
        { boxClass: "two", heading: "Fully furnished house for sale", size: "Bed:4 Bath:6", description: "Okponglo, Legon", price: "GH₵ 700,000" },
        { boxClass: "three", heading: "House with swimmig pool for sale", size: "Bed:5 Bath:9", description: "Bantama, Ashanti Region", price: "GH₵ 699,000" },
        { boxClass: "four", heading: "Affordable house for sale", size: "Includes a 2-car garage", description: "Cantoments, Accra", price: "GH₵ 900,000" },
        { boxClass: "five", heading: "Storey Building for sale", size: "Bed:6 Bath:9", description: "@ Haatso, Accra", price: "GH₵ 1,250,000" },
        { boxClass: "six", heading: "4 bedroom house for sale", size: "1000sqft", description: "Greater-Accra, Dansoman", price: "GH₵ 250,000" },
        { boxClass: "seven", heading: "Land for Sale at Kasoa", size: "70/100sqft", description: "Kasoa, Central Region", price: "GH₵ 20,000" },
        { boxClass: "eight", heading: "Quatar Plot For Lease", size: "70sqft", description: "Greater-Accra, Dansoman", price: "GH₵ 25,000" },
        { boxClass: "nine", heading: "Shops for lease", size: "2000m²", description: "Kaneshie, Greater-Accra", price: "GH₵ 1,000" },
        { boxClass: "ten", heading: "Office Space for rent", size: "1300m²", description: "Gbawe, Greater-Accra", price: "GH₵ 2,000 negotiable" },
    ];

    return (
        <div id="container">
            {listings.map((item, index) => (
                <ListingItem key={index} {...item} />
            ))}
        </div>
    );
};

export default Listings;
