import PageMotion, { PageItem } from '../components/PageMotion'
import { pageShell } from '../lib/ui'

export default function Partners() {
  return (
    <PageMotion>
      <section className={`${pageShell} min-h-screen`}>
        <div>
          <PageItem>
            <h1 className="mb-4 text-3xl font-bold text-[#ead9ec]">Our Partners</h1>
          </PageItem>
          <PageItem>
            <p className="text-[#efe3f0]/80">
              We collaborate with academic institutions, industry partners, and NGOs to advance chemical sciences in the
              Bicol region.
            </p>
          </PageItem>
        </div>
      </section>
    </PageMotion>
  )
}
