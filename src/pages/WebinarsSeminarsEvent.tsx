import { useCallback, useState } from 'react';
import { PageItem } from '../components/PageMotion';
import EventPageLayout from '../components/EventPageLayout';
import { EventPhotoButton, EventPhotoLightbox, type EventPhoto } from '../components/EventPhoto';

import chemTuroPoster from '../assets/images/pages/organization-overview/educational-seminars/484510295_1226855222777635_106740579527946506_n.jpg';
import webinarPoster02 from '../assets/images/pages/organization-overview/educational-seminars/485149812_1228859229243901_1190122396517779084_n.jpg';
import webinarPoster03 from '../assets/images/pages/organization-overview/educational-seminars/485163252_1227168496079641_3990161548584464912_n.jpg';
import webinarPoster04 from '../assets/images/pages/organization-overview/educational-seminars/485308132_1229621319167692_4012431602356506619_n.jpg';
import webinarPoster05 from '../assets/images/pages/organization-overview/educational-seminars/491339583_1253523046777519_192801929423275688_n.jpg';
import webinarPoster06 from '../assets/images/pages/organization-overview/educational-seminars/491403040_1255118039951353_3626650937279252342_n.jpg';
import quimiConnectPoster from '../assets/images/pages/organization-overview/educational-seminars/496036046_1281394870657003_8382585524015298110_n.jpg';

const webinarPosters: EventPhoto[] = [
  { src: chemTuroPoster, alt: 'ChemTuro educational webinar poster' },
  { src: webinarPoster02, alt: 'Educational webinar poster 2' },
  { src: webinarPoster03, alt: 'Educational webinar poster 3' },
  { src: webinarPoster04, alt: 'Educational webinar poster 4' },
  { src: webinarPoster05, alt: 'Educational webinar poster 5' },
  { src: webinarPoster06, alt: 'Educational webinar poster 6' }
];

const workshopPhotos: EventPhoto[] = [
  {
    src: quimiConnectPoster,
    alt: 'QuimiConnect seminar and workshop poster'
  },
  {
    src: new URL(
      '../assets/images/pages/organization-overview/educational-seminars/779357455_1390472073226350_3849991973947302086_n.jfif',
      import.meta.url
    ).href,
    alt: 'Seminar and workshop activity photo'
  }
];

export default function WebinarsSeminarsEvent() {
  const [selectedPhoto, setSelectedPhoto] = useState<EventPhoto | null>(null);
  const closePhoto = useCallback(() => setSelectedPhoto(null), []);

  return (
    <EventPageLayout
      title="Educational Webinars & Seminars"
      description="Placeholder: Introduce the society's learning events, featured topics, and the people they bring together."
    >
      <section className="mt-8" aria-labelledby="webinar-series-title">
        <PageItem>
          <h2 id="webinar-series-title" className="text-2xl font-bold text-[#ead9ec] sm:text-3xl">
            Webinar Series
          </h2>
        </PageItem>
        <PageItem>
          <p className="mt-2 text-sm text-[#efe3f0]/65">Select a poster to view it at full size.</p>
        </PageItem>

        <div className="mx-auto mt-5 grid max-w-4xl grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-8">
          {webinarPosters.map((photo, index) => (
            <PageItem key={photo.src} className="min-w-0">
              <EventPhotoButton
                photo={photo}
                onOpen={setSelectedPhoto}
                imageClassName="h-auto w-full object-contain"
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
        <PageItem>
          <p className="mt-2 text-sm text-[#efe3f0]/65">
            Placeholder: Add details about the sessions, speakers, and hands-on activities.
          </p>
        </PageItem>

        <div className="mx-auto mt-5 grid max-w-3xl grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-7">
          {workshopPhotos.map((photo, index) => (
            <PageItem key={photo.src} className="min-w-0">
              <EventPhotoButton
                photo={photo}
                onOpen={setSelectedPhoto}
                imageClassName="h-auto w-full object-contain"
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
