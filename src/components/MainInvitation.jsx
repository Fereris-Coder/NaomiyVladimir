import React from 'react';
import localConfig from '../config.json';

// Sections
import WelcomeSection from './sections/WelcomeSection';
import CoupleIntro from './sections/CoupleIntro';
import LocationSection from './sections/LocationSection';
import AgendaTimeline from './sections/AgendaTimeline';
import DressCodeGifts from './sections/DressCodeGifts';

export default function MainInvitation({ event, config: dbConfig }) {
    // Determinar la configuración a utilizar
    let finalConfig = localConfig;

    if (event && dbConfig) {
        // Separar nombres si contiene ' y ' o usar título completo
        const names = event.title.split(' y ');
        const person1 = names[0] || 'Novia';
        const person2 = names[1] || 'Novio';

        // Parsear fecha
        const evDate = new Date(event.event_date);
        const dateStr = evDate.toISOString().split('T')[0];
        const dateDisplay = evDate.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
        const timeDisplay = evDate.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', hour12: false });

        // Mapear detalles de transferencia bancaria
        const parsedBankDetails = {
            bankName: "Transferencia Bancaria",
            accountType: "Instrucciones de Regalo",
            accountNumber: "",
            accountName: event.title,
            idNumber: "",
            email: "",
            phone: ""
        };

        if (dbConfig.gift_bank_info) {
            // Guardamos el string completo en accountName para que se muestre en el componente
            parsedBankDetails.accountName = dbConfig.gift_bank_info;
        }

        finalConfig = {
            ...localConfig,
            welcomeMessage: "¡Unimos nuestros caminos y nos encantaría compartir este momento contigo!",
            couple: {
                person1: person1,
                person2: person2,
                date: dateStr,
                dateDisplay: dateDisplay,
                time: timeDisplay,
                location: dbConfig.location_party || "Lugar del Evento",
                hashtag: `#${person1.replace(/\s+/g, '')}Y${person2.replace(/\s+/g, '')}`
            },
            bankDetails: parsedBankDetails,
            links: {
                rsvpForm: `/rsvp/${event.slug}`,
                spotifyPlaylist: dbConfig.music_url || localConfig.links.spotifyPlaylist,
                catedralMap: dbConfig.location_ceremony_url || localConfig.links.catedralMap,
                recepcionMap: dbConfig.location_party_url || localConfig.links.recepcionMap
            }
        };
    }

    return (
        <div className="w-full bg-transparent pb-10 relative overflow-hidden transition-colors duration-500">
            <WelcomeSection config={finalConfig} />
            <CoupleIntro config={finalConfig} />
            <LocationSection config={finalConfig} />
            <AgendaTimeline config={finalConfig} />
            <DressCodeGifts config={finalConfig} />
        </div>
    );
}
