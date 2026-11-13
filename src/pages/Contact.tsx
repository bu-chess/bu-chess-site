import PageMotion, { PageItem } from '../components/PageMotion'
import { pageShell } from '../lib/ui'

export default function Contact() {
  return (
    <PageMotion>
      <section className={`${pageShell} min-h-screen`}>
        <div>
          <PageItem>
            <h1 className="mb-4 text-2xl font-semibold text-[#ead9ec]">Contact</h1>
          </PageItem>
          <PageItem>
            <p className="text-[#efe3f0]/80">
              For partnership inquiries and events, email:{' '}
              <a className="text-[#c68de5] hover:text-[#d9a6ec]" href="mailto:info@buchess.org">
                info@buchess.org
              </a>
            </p>
          </PageItem>
        </div>
      </section>
    </PageMotion>
  )
}
