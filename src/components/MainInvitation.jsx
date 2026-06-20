import React from 'react';
import config from '../config.json';

// Sections
import WelcomeSection from './sections/WelcomeSection';
import CoupleIntro from './sections/CoupleIntro';
import LocationSection from './sections/LocationSection';
import AgendaTimeline from './sections/AgendaTimeline';
import DressCodeGifts from './sections/DressCodeGifts';

export default function MainInvitation() {
    return (
        <div className="w-full bg-transparent pb-10 relative overflow-hidden transition-colors duration-500">
            <WelcomeSection config={config} />
            <CoupleIntro config={config} />
            <LocationSection config={config} />
            <AgendaTimeline config={config} />
            <DressCodeGifts config={config} />
        </div>
    );
}
