import { BookOpen, FlaskConical, Microscope, Users } from 'lucide-react';
import PageMotion, { PageItem } from '../components/PageMotion';
import PageHeader from '../components/PageHeader';
import { glassCard, pageShell, richText } from '../lib/ui';

// Descriptions can mix in bold: write them as JSX, e.g. <>… <strong>bold</strong> …</> (see richText).

const departmentTopics = [
  {
    icon: BookOpen,
    title: 'Academic Programs',
    description:
      'Placeholder: Add an overview of the department’s chemistry programs and areas of study.'
  },
  {
    icon: Microscope,
    title: 'Research & Laboratories',
    description:
      'Placeholder: Describe the department’s research interests, laboratory facilities, and student opportunities.'
  },
  {
    icon: Users,
    title: 'People & Community',
    description:
      'Placeholder: Introduce department faculty, staff, students, and community activities.'
  },
  {
    icon: FlaskConical,
    title: 'Our Department',
    description:
      'Placeholder: Share the department’s history, mission, and contribution to chemistry education.'
  }
];

export default function About() {
  return (
    <PageMotion>
      <section className={pageShell}>
        <PageHeader
          eyebrow="Bicol University · Chemistry Department"
          title="About the Department"
          description={
            <>
              Placeholder: Add a brief introduction to the <strong>Chemistry Department</strong>,
              its role at Bicol University, and what makes its learning community distinctive.
            </>
          }
        />

        <div className="mt-10 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-2">
          {departmentTopics.map(({ icon: Icon, title, description }) => (
            <PageItem key={title} className={`${glassCard} h-full p-6 sm:p-8`}>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#ad63cf]/25">
                <Icon className="h-6 w-6 text-[#dba4eb]" aria-hidden />
              </span>
              <h2 className="mt-5 text-xl font-bold text-[#ead9ec] sm:text-2xl">{title}</h2>
              <p className={`mt-3 text-[15px] leading-relaxed text-[#efe3f0]/80 sm:text-base ${richText}`}>
                {description}
              </p>
            </PageItem>
          ))}
        </div>
      </section>
    </PageMotion>
  );
}
