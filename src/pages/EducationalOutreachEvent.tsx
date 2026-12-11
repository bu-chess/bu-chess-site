import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { CalendarDays, MapPin, Users } from 'lucide-react';
import { PageItem } from '../components/PageMotion';
import EventPageLayout from '../components/EventPageLayout';
import { EventPhotoLightbox, EventPhotoSlideshow, type EventPhoto } from '../components/EventPhoto';
import { eventMedia, glassCard, horizontalScrollStrip, richText } from '../lib/ui';

type OutreachSchool = {
  name: string;
  description: ReactNode;
  when: string;
  where: string;
  who: string;
  photos: EventPhoto[];
};

function createSchoolPhotos(assets: Record<string, string>, schoolName: string): EventPhoto[] {
  const sortedAssets = Object.entries(assets).sort(([left], [right]) =>
    left.localeCompare(right, undefined, { numeric: true })
  );

  if (sortedAssets.length === 0) {
    throw new Error(`No outreach photos found for ${schoolName}.`);
  }

  return sortedAssets.map(([, src], index) => ({
    src,
    alt: `${schoolName} educational outreach photo ${index + 1}`
  }));
}

const cabanganPhotos = createSchoolPhotos(
  import.meta.glob<string>(
    '../assets/images/pages/organization-overview/educational-outreach-program/cabangan-elementary-school/*.{jpg,jfif}',
    { eager: true, import: 'default' }
  ),
  'Cabangan Elementary School'
);

const kilicaoPhotos = createSchoolPhotos(
  import.meta.glob<string>(
    '../assets/images/pages/organization-overview/educational-outreach-program/kilicao-elementary-school/*.{jpg,jfif}',
    { eager: true, import: 'default' }
  ),
  'Kilicao Elementary School'
);

const chemikayatPhotos = createSchoolPhotos(
  import.meta.glob<string>(
    '../assets/images/pages/organization-overview/educational-outreach-program/chemikayat-malilipot-national-high-school/*.{jpg,jfif}',
    { eager: true, import: 'default' }
  ),
  'CHEMIkayat · Malilipot NHS'
);

const schools: OutreachSchool[] = [
  {
    name: 'Cabangan Elementary School',
    description: (
      <>
        Implemented with <strong>BU RCSMED</strong>, the outreach program, participated in by{' '}
        <strong>Grade 3 and Grade 4 students</strong>, introduced the{' '}
        basic chemistry concepts behind the set of experiments to be performed
        and sparked interest in the field of chemical sciences as an initial point of their journey
        towards pursuing chemistry by providing them with the basic techniques and
        a glimpse into the laboratory setting.
      </>
    ),
    when: 'October 1, 2025',
    where: 'Cabangan Elementary School',
    who: 'Grade 3 and Grade 4 students',
    photos: cabanganPhotos
  },
  {
    name: 'Kilicao Elementary School',
    description: (
      <>
        Aims to bring the excitement of chemistry to elementary school students
        through engaging, age-appropriate laboratory activities. Designed to spark
        curiosity and nurture an early appreciation for science, the program introduces basic
        chemical concepts through simple, safe, and interactive experiments.
      </>
    ),
    when: 'October 14, 2026',
    where: 'Kilicao Elementary School',
    who: 'Add participating members and learners',
    photos: kilicaoPhotos
  },
  {
    name: 'CHEMIkayat · Malilipot NHS',
    description:
      'Placeholder: Describe the program, its participants, and the chemistry topics explored.',
    when: 'Add event date',
    where: 'Malilipot National High School',
    who: 'Add participating members and learners',
    photos: chemikayatPhotos
  }
];

export default function EducationalOutreachEvent() {
  const [selectedSchoolIndex, setSelectedSchoolIndex] = useState(1);
  const [selectedPhoto, setSelectedPhoto] = useState<EventPhoto | null>(null);
  const selectedSchool = schools[selectedSchoolIndex];
  const tabListRef = useRef<HTMLDivElement>(null);
  const hasCenteredTab = useRef(false);

  // Keep the selected tab centred when the row scrolls sideways (scrolls the row, never the page)
  useEffect(() => {
    const tabList = tabListRef.current;
    const tab = tabList?.children[selectedSchoolIndex];
    if (!tabList || !(tab instanceof HTMLElement)) return;

    tabList.scrollTo({
      left: tab.offsetLeft - (tabList.clientWidth - tab.offsetWidth) / 2,
      behavior: hasCenteredTab.current ? 'smooth' : 'auto'
    });
    hasCenteredTab.current = true;
  }, [selectedSchoolIndex]);

  const closePhoto = useCallback(() => setSelectedPhoto(null), []);

  return (
    <EventPageLayout
      title="Educational Outreach Programs"
      description={
        <>
          In collaboration with Bicol University offices, such as the{' '}
          <strong>
            Regional Center for Science and Mathematics Education Development (BU-RCSMED)
          </strong>
          , BU CheSS promotes science education, student learning, and community engagement through
          meaningful educational initiatives and interactive activities.
        </>
      }
    >
      <section className="mt-8" aria-labelledby="outreach-school-title">
        <PageItem>
          <h2 id="outreach-school-title" className="text-xl font-bold text-[#ead9ec] sm:text-2xl">
            School visits
          </h2>
        </PageItem>
        <PageItem className="mt-4">
          <div
            ref={tabListRef}
            role="tablist"
            aria-label="Outreach schools"
            className={`relative flex gap-x-6 py-1 ${horizontalScrollStrip}`}
          >
            {schools.map((school, index) => {
              const isSelected = index === selectedSchoolIndex;

              return (
                <button
                  key={school.name}
                  type="button"
                  role="tab"
                  id={`outreach-school-tab-${index}`}
                  aria-selected={isSelected}
                  aria-controls="outreach-school-panel"
                  onClick={() => setSelectedSchoolIndex(index)}
                  className={`shrink-0 whitespace-nowrap border-b-2 pb-1 text-left text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dba4eb] sm:text-base ${
                    isSelected
                      ? 'border-[#c68de5] font-semibold text-[#ead9ec]'
                      : 'border-transparent text-[#efe3f0]/60 hover:text-white'
                  }`}
                >
                  {school.name}
                </button>
              );
            })}
          </div>
        </PageItem>

        <div
          id="outreach-school-panel"
          role="tabpanel"
          aria-labelledby={`outreach-school-tab-${selectedSchoolIndex}`}
          // Side by side only from xl up; narrower, the 16:9 photo is shorter than the card
          className="mt-5 grid items-stretch gap-4 lg:gap-6 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"
        >
          <PageItem className="min-w-0">
            <EventPhotoSlideshow
              key={selectedSchool.name}
              photos={selectedSchool.photos}
              onOpen={setSelectedPhoto}
              ariaLabel={`${selectedSchool.name} outreach photos`}
              className={`${eventMedia.hero} w-full`}
              paused={Boolean(selectedPhoto)}
            />
          </PageItem>

          <PageItem className={`${glassCard} h-full p-5 sm:p-6`}>
            <h3 className="text-xl font-bold leading-snug text-[#ead9ec] sm:text-2xl">
              {selectedSchool.name}
            </h3>
            <p className={`mt-3 text-[15px] leading-relaxed text-[#efe3f0]/80 ${richText}`}>
              {selectedSchool.description}
            </p>

            <dl className="mt-5 space-y-3 border-t border-white/10 pt-4">
              {[
                { icon: CalendarDays, label: 'When', value: selectedSchool.when },
                { icon: MapPin, label: 'Where', value: selectedSchool.where },
                { icon: Users, label: 'Who', value: selectedSchool.who }
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#c68de5]" aria-hidden />
                  <div>
                    <dt className="font-monda text-xs text-[#efe3f0]/55">{label}</dt>
                    <dd className="mt-1 text-sm text-[#efe3f0]/80">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </PageItem>
        </div>
      </section>

      <EventPhotoLightbox photo={selectedPhoto} onClose={closePhoto} />
    </EventPageLayout>
  );
}
