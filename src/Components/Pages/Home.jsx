import react from 'react';
import Hero from '../Hero';
import ProductSection from '../ProductSection';
import Header from '../Header';

export default function Home(){
    return (
        <div>
            <Header/>
            <Hero/>
            <ProductSection/>
        </div>
    )
}