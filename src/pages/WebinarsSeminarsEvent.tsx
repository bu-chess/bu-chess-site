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

const webinarPosters: EventPhoto[] = [
  { src: chemTuroPoster, alt: 'ChemTuro educational webinar poster' },
  { src: webinarPoster02, alt: 'Educational webinar poster 2' },
  { src: webinarPoster03, alt: 'Educational webinar poster 3' },
  { src: webinarPoster04, alt: 'Educational webinar poster 4' },
  { src: webinarPoster05, alt: 'Educational webinar poster 5' },
  { src: webinarPoster06, alt: 'Educational webinar poster 6' }
];

const workshopPhotos: EventPhoto[] = [
  { src: quimiConnectPoster, alt: 'QuimiConnect seminar and workshop poster' },
  { src: workshopPhoto, alt: 'Seminar and workshop activity photo' }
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
        <PageItem>
          <p className="mt-2 text-sm text-[#efe3f0]/65">Placeholder</p>
        </PageItem>

        <div className={`mt-5 ${eventGalleryGrid}`}>
          {webinarPosters.map((photo, index) => (
            <PageItem key={photo.src} className="min-w-0">
              <EventPhotoButton
                photo={photo}
                onOpen={setSelectedPhoto}
                frameClassName={eventMedia.poster}
              />
              <h3 className="mt-3 text-sm font-semibold text-[#ead9ec] sm:text-base">
                {index === 0 ? 'ChemTuro' : `Webinar poster ${String(index + 1).padStart(2, '0')}`}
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
          {workshopPhotos.map((photo, index) => (
            <PageItem key={photo.src} className="min-w-0">
              <EventPhotoButton
                photo={photo}
                onOpen={setSelectedPhoto}
                frameClassName={eventMedia.pair}
              />
              <h3 className="mt-3 text-sm font-semibold text-[#ead9ec] sm:text-base">
                {index === 0 ? 'QuimiConnect' : `Workshop activity ${index}`}
              </h3>
            </PageItem>
          ))}
        </div>
      </section>

      <EventPhotoLightbox photo={selectedPhoto} onClose={closePhoto} />
    </EventPageLayout>
  );
}
