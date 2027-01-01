import siteConfig from '../../data/siteConfig'
import useDocumentMeta from '../../hooks/useDocumentMeta'
import './Legal.css'

const content = {
  privacy: {
    title: 'Privacy Policy',
    sections: [
      ['Overview', `This policy explains how ${siteConfig.brand} handles information you share with us through this website.`],
      ['Information you share', 'When you send a booking enquiry, the details you enter (such as your name, mobile number, email, event date and location) are placed into a WhatsApp or email message on your own device. Nothing is sent until you choose to send that message.'],
      ['How we use it', 'We use enquiry details only to respond to you, confirm availability, prepare a quote and deliver the service you request.'],
      ['Content we create', 'Photos and videos captured during your shoot are created for you. We will ask for your permission before using any of your content in our own portfolio or marketing.'],
      ['Third-party services', 'Messages you send through WhatsApp or email are also subject to those providers\' own privacy policies.'],
      ['Contact', `For any privacy question or request, write to ${siteConfig.email}.`],
    ],
  },
  terms: {
    title: 'Terms and Conditions',
    sections: [
      ['Enquiries', 'Submitting an enquiry through this website does not confirm a booking. A booking is confirmed only after our team confirms availability and the agreed terms with you.'],
      ['Pricing', 'Prices, inclusions and delivery timelines are shared in your quote and may vary by date, location and requirements.'],
      ['Rescheduling and cancellation', 'Rescheduling and cancellation terms will be shared with your quote and apply once your booking is confirmed.'],
      ['Content and usage', 'You receive the edited content agreed in your booking for personal or business use as specified in your quote.'],
      ['Venue permissions', 'Please make sure filming is permitted at your venue. We are not responsible for restrictions placed by venues or third parties.'],
      ['Contact', `Questions about these terms can be sent to ${siteConfig.email}.`],
    ],
  },
}

export default function Legal({ type = 'privacy' }) {
  const page = content[type]
  useDocumentMeta(page.title)
  return (
    <div className="legal page-hero container">
      <span className="eyebrow">Legal</span>
      <h1 className="legal__title">{page.title}</h1>
      <p className="legal__note mono">Template — please review with your legal advisor before publishing.</p>
      <div className="legal__body">
        {page.sections.map(([h, p]) => (
          <section key={h}>
            <h2>{h}</h2>
            <p>{p}</p>
          </section>
        ))}
      </div>
    </div>
  )
}
