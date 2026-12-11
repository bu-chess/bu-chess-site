import { useCallback, useState } from 'react';
import { PageItem } from '../components/PageMotion';
import EventPageLayout from '../components/EventPageLayout';
import { EventPhotoButton, EventPhotoLightbox, type EventPhoto } from '../components/EventPhoto';
import { eventGalleryGrid, eventMedia, eventPairGrid } from '../lib/ui';

import chemTuroPoster from '../assets/images/pages/organization-overview/educational-seminars/educational-seminars-img-1.jpg';
import webinarPoster02 from '../assets/images/pages/organization-overview/educational-seminars/educational-seminars-img-2.jpg';
import webinarPoster03 from '../assets/images/pages/organization-overview/educational-seminars/educational-seminars-img-3.jpg';
import webinarPoster04 from '../assets/images/pages/organization-overview/educational-seminars/educational-seminars-img-4.jpg';
import webinarPoster05 from '../assets/images/pages/organization-overview/educational-seminars/educational-seminars-img-5.jpg';
import webinarPoster06 from '../assets/images/pages/organization-overview/educational-seminars/educational-seminars-img-6.jpg';
import quimiConnectPoster from '../assets/images/pages/organization-overview/educational-seminars/educational-seminars-img-7.jpg';
import workshopPhoto from '../assets/images/pages/organization-overview/educational-seminars/educational-seminars-img-8.jfif';

/** A photo with the event title shown under it (in capitals) */
type TitledPhoto = EventPhoto & { title: string };

const webinarPosters: TitledPhoto[] = [
  { src: chemTuroPoster, title: 'ChemTuro', alt: 'ChemTuro: Chemists Imparting Knowledge webinar poster' },
  { src: webinarPoster02, title: 'ChemSaliksik', alt: 'ChemSaliksik: Chemists in Search for Advancement webinar poster' },
  { src: webinarPoster03, title: 'KimiKalidad', alt: 'KimiKalidad: The Laboratory Chemist webinar poster' },
  { src: webinarPoster04, title: 'KimiKalikasan', alt: 'KimiKalikasan: The Environmental Purpose of Chemists webinar poster' },
  { src: webinarPoster05, title: 'Chemestible', alt: 'Chemestible: Chemists’ Endeavors in the Food Industry webinar poster' },
  { src: webinarPoster06, title: 'Chemvestigate', alt: 'Chemvestigate: Chem You Seek Forensics? webinar poster' }
];

const workshopPhotos: TitledPhoto[] = [
  { src: quimiConnectPoster, title: 'QuimiConnect', alt: 'QuimiConnect: Discovering the Chemistry of Everyday Life seminar poster' },
  { src: workshopPhoto, title: 'Empowering Future Chemists', alt: 'Participants of Empowering Future Chemists: An IP Awareness Workshop' }
];

export default function WebinarsSeminarsEvent() {
  const [selectedPhoto, setSelectedPhoto] = useState<EventPhoto | null>(null);
  const closePhoto = useCallback(() => setSelectedPhoto(null), []);

  return (
    <EventPageLayout
      title="Educational Webinars & Seminars"
      description={
        <>
          <strong>BU CheSS</strong> conducts webinars that promote{' '}
          <strong>chemistry education, professional growth, and knowledge-sharing</strong> by
          exploring diverse chemistry-related topics, sharing{' '}
          <strong>expert insights, and introducing participants to career opportunities</strong> in
          the field of chemistry.
        </>
      }
    >
      <section className="mt-8" aria-labelledby="webinar-series-title">
        <PageItem>
          <h2 id="webinar-series-title" className="text-2xl font-bold text-[#ead9ec] sm:text-3xl">
            Webinar Series
          </h2>
        </PageItem>

        <div className={`mt-5 ${eventGalleryGrid}`}>
          {webinarPosters.map((photo) => (
            <PageItem key={photo.src} className="min-w-0">
              <EventPhotoButton
                photo={photo}
                onOpen={setSelectedPhoto}
                frameClassName={eventMedia.poster}
              />
              <h3 className="mt-3 text-sm font-semibold uppercase tracking-wide text-[#ead9ec] sm:text-base">
                {photo.title}
              </h3>
            </PageItem>
          ))}
        </div>
      </section>

      <section className="mt-10 sm:mt-14" aria-labelledby="seminars-workshops-title">
        <PageItem>
          <h2
            id="seminars-workshops-title"
            className="text-2xl font-bold text-[#ead9ec] sm:text-3xl"
          >
            Seminars & Workshops
          </h2>
        </PageItem>

        <div className={`mt-5 ${eventPairGrid}`}>
          {workshopPhotos.map((photo) => (
            <PageItem key={photo.src} className="min-w-0">
              <EventPhotoButton
                photo={photo}
                onOpen={setSelectedPhoto}
                frameClassName={eventMedia.pair}
              />
              <h3 className="mt-3 text-sm font-semibold uppercase tracking-wide text-[#ead9ec] sm:text-base">
                {photo.title}
              </h3>
            </PageItem>
          ))}
        </div>
      </section>

      <EventPhotoLightbox photo={selectedPhoto} onClose={closePhoto} />
    </EventPageLayout>
  );
}
