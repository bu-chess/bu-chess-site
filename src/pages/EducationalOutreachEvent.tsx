import { useCallback, useState } from 'react';
import { CalendarDays, MapPin, Users } from 'lucide-react';
import { PageItem } from '../components/PageMotion';
import EventPageLayout from '../components/EventPageLayout';
import { EventPhotoLightbox, EventPhotoSlideshow, type EventPhoto } from '../components/EventPhoto';
import { glassCard } from '../lib/ui';

type OutreachSchool = {
  name: string;
  description: string;
  where: string;
  photos: EventPhoto[];
};

function createSchoolPhotos(assets: Record<string, string>, schoolName: string): EventPhoto[] {
  const sortedAssets = Object.entries(assets).sort(([left], [right]) => left.localeCompare(right));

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
).sort(
  (left, right) => Number(!left.src.includes('79e84010')) - Number(!right.src.includes('79e84010'))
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
    description:
      'Placeholder: Describe the chemistry activities and learning experiences shared with the pupils.',
    where: 'Cabangan Elementary School',
    photos: cabanganPhotos
  },
  {
    name: 'Kilicao Elementary School',
    description:
      'Placeholder: Add a short summary of this outreach visit and the activities conducted.',
    where: 'Kilicao Elementary School',
    photos: kilicaoPhotos
  },
  {
    name: 'CHEMIkayat · Malilipot NHS',
    description:
      'Placeholder: Describe the program, its participants, and the chemistry topics explored.',
    where: 'Malilipot National High School',
    photos: chemikayatPhotos
  }
];

export default function EducationalOutreachEvent() {
  const [selectedSchoolIndex, setSelectedSchoolIndex] = useState(1);
  const [selectedPhoto, setSelectedPhoto] = useState<EventPhoto | null>(null);
  const selectedSchool = schools[selectedSchoolIndex];

  const selectSchool = (index: number) => {
    setSelectedSchoolIndex(index);
  };

  const closePhoto = useCallback(() => setSelectedPhoto(null), []);

  return (
    <EventPageLayout
      title="Educational Outreach Programs"
      description="Placeholder: Introduce the society's outreach efforts and how members bring hands-on chemistry learning to local schools."
    >
      <section className="mt-8" aria-labelledby="outreach-school-title">
        <PageItem>
          <h2 id="outreach-school-title" className="text-xl font-bold text-[#ead9ec] sm:text-2xl">
            School visits
          </h2>
        </PageItem>
        <PageItem className="mt-4">
          <div
            role="tablist"
            aria-label="Outreach schools"
            className="flex flex-wrap gap-x-6 gap-y-3"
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
                  onClick={() => selectSchool(index)}
                  className={`border-b-2 pb-1 text-left text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dba4eb] sm:text-base ${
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
          className="mt-5 grid items-stretch gap-4 md:grid-cols-2 lg:gap-6"
        >
          <PageItem className="min-w-0">
            <EventPhotoSlideshow
              key={selectedSchool.name}
              photos={selectedSchool.photos}
              onOpen={setSelectedPhoto}
              ariaLabel={`${selectedSchool.name} outreach photos`}
              className="w-full"
              imageClassName="object-contain"
              paused={Boolean(selectedPhoto)}
              naturalSize
            />
          </PageItem>

          <PageItem className={`${glassCard} h-full p-5 sm:p-6`}>
            <h3 className="text-xl font-bold leading-snug text-[#ead9ec] sm:text-2xl">
              {selectedSchool.name}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-[#efe3f0]/80">
              {selectedSchool.description}
            </p>

            <dl className="mt-5 space-y-3 border-t border-white/10 pt-4">
              <div className="flex items-start gap-3">
                <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-[#c68de5]" aria-hidden />
                <div>
                  <dt className="font-monda text-xs text-[#efe3f0]/55">When</dt>
                  <dd className="mt-1 text-sm text-[#efe3f0]/80">Add event date</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c68de5]" aria-hidden />
                <div>
                  <dt className="font-monda text-xs text-[#efe3f0]/55">Where</dt>
                  <dd className="mt-1 text-sm text-[#efe3f0]/80">{selectedSchool.where}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#c68de5]" aria-hidden />
                <div>
                  <dt className="font-monda text-xs text-[#efe3f0]/55">Who</dt>
                  <dd className="mt-1 text-sm text-[#efe3f0]/80">
                    Add participating members and learners
                  </dd>
                </div>
              </div>
            </dl>
          </PageItem>
        </div>
      </section>

      <EventPhotoLightbox photo={selectedPhoto} onClose={closePhoto} />
    </EventPageLayout>
  );
}
