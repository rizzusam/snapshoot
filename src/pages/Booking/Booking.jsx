import BookingForm from '../../components/BookingForm/BookingForm'
import RevealText from '../../components/RevealText/RevealText'
import siteConfig, { whatsappLink } from '../../data/siteConfig'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import './Booking.css'

export default function Booking() {
  useDocumentMeta('Book a Shoot', 'Send a Snapshoot booking enquiry — choose your service, date and location, and we will confirm availability on WhatsApp.')

  return (
    <div className="bk">
      <div className="page-hero container bk__layout">
        <aside className="bk__aside">
          <span className="eyebrow">Book a Shoot</span>
          <RevealText as="h1" className="bk__title" immediate text={['Let\'s plan', 'your *shoot.*']} />
          <p className="muted bk__lead">Five quick steps. Your details are sent to our team as a WhatsApp enquiry — we'll confirm availability and share a quote.</p>
          <ol className="bk__how">
            <li><span className="mono">01</span>Fill in your shoot details</li>
            <li><span className="mono">02</span>Send the enquiry on WhatsApp</li>
            <li><span className="mono">03</span>We confirm and share a quote</li>
          </ol>
          <div className="bk__contact">
            <span className="mono">Prefer to talk?</span>
            <a href={whatsappLink(`Hi ${siteConfig.brand}!`)} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </div>
        </aside>
        <section className="bk__form" aria-label="Booking enquiry form">
          <BookingForm />
        </section>
      </div>
    </div>
  )
}
