import { useState } from 'react';
import { faqs } from '../content/site';
import { contact, getWhatsAppHref } from '../content/contact';
import Container from './Container';
import Icon from './Icon';
import Section from './Section';
import WhatsAppIcon from './WhatsAppIcon';

const whatsapp = getWhatsAppHref("Hello, I'd like to ask a question about booking a consultation.");

export default function FaqSplit() {
  const [open, setOpen] = useState<number | null>(0);
  return <Section spacing="standard" className="faq-split" aria-labelledby="faq-split-title">
    <Container className="faq-split__layout">
      <div className="faq-split__intro">
        <p className="eyebrow">Common questions</p>
        <h2 id="faq-split-title">Before you book.</h2>
        <p>General information to help you prepare for a conversation with the clinic.</p>
        <aside className="faq-split__contact">
          <span className="faq-split__contact-icon"><WhatsAppIcon className="whatsapp-mark" /></span>
          <div><strong>Still unsure?</strong><span>Call or WhatsApp the clinic.</span></div>
          <a href={`tel:${contact.phoneHref}`} aria-label={`Call ${contact.phone}`}><Icon name="phone" /><span>{contact.phone}</span></a>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="whatsapp-mark" /><span>WhatsApp the clinic</span></a>
        </aside>
      </div>
      <div className="faq-split__list" data-count={faqs.length}>
        {faqs.map((faq, index) => <article
          className={`faq-split__item${open === index ? ' is-open' : ''}`}
          key={faq.question}
          style={{ transitionDelay: open === null || open === index ? '0ms' : undefined }}
        >
          <h3><button type="button" aria-expanded={open === index} aria-controls={`faq-split-answer-${index}`} id={`faq-split-question-${index}`} onClick={() => setOpen((current) => current === index ? null : index)}>
            <span className="faq-split__index">0{index + 1}</span><span>{faq.question}</span><i aria-hidden="true" />
          </button></h3>
          <div className="faq-split__answer" id={`faq-split-answer-${index}`} role="region" aria-labelledby={`faq-split-question-${index}`} aria-hidden={open !== index}><div><p>{faq.answer}</p></div></div>
        </article>)}
      </div>
    </Container>
  </Section>;
}
