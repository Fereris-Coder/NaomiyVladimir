import React from 'react';
import floral1 from '../../floralAdd/white_floral_1.png';
import floral2 from '../../floralAdd/white_floral_2.png';

export default function BigFlorals() {
    // Scale is 3 times bigger, separated and interspersed along the scroll height
    const commonStyle = {
        position: 'absolute',
        width: 'clamp(300px, 45vw, 600px)',
        opacity: 0.65,
        mixBlendMode: 'multiply',
        filter: 'brightness(1.05) contrast(1.05)',
        pointerEvents: 'none',
        zIndex: 0,
    };

    return (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
            <img src={floral1} style={{ ...commonStyle, top: '15%', left: '-10%' }} alt="" />
            <img src={floral2} style={{ ...commonStyle, top: '40%', right: '-12%', transform: 'scaleX(-1)' }} alt="" />
            <img src={floral1} style={{ ...commonStyle, top: '65%', left: '-8%', transform: 'rotate(15deg)' }} alt="" />
            <img src={floral2} style={{ ...commonStyle, top: '90%', right: '-10%', transform: 'scaleX(-1) rotate(-10deg)' }} alt="" />
        </div>
    );
}
