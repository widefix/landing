import type { ClutchReferral } from '@/lib/clutchReferral'
import Image from 'next/image'
import ContactForm from './ContactForm'
import ClientTrust from '@/components/rails/ClientTrust'
import ClutchAwards from '@/components/rails/ClutchAwards'
import ClutchWidget from '@/components/ClutchWidget'

export default function ContactComponent({ referral, estimateMessage, isFirstTask }: { referral?: ClutchReferral; estimateMessage?: string; isFirstTask?: boolean }) {
  return (
    <>
      <section className="rails-section rails-hero contact-hero" id="contact">
        <div className="inner contact-hero-grid">
          <div className="contact-hero-copy">
            <p className="rails-eyebrow">{referral ? referral.label : 'Your application, a clear next step'}</p>
            {isFirstTask ? <h1>Tell us about your <span>first task</span></h1> : <h1>Let&apos;s talk about your <span>{referral?.focus ?? 'Rails application'}</span></h1>}
            <p className="hero-description">
              {isFirstTask ? "Describe the problem you’d like us to solve. We’ll confirm whether it fits our $200 introductory offer before you pay." : referral?.description ?? "Tell us where your application stands today, what needs attention and what you want to build next. We’ll discuss a practical path for handover, maintenance and ongoing development."}
            </p>
            <ClutchAwards />
          </div>
          <div className="contact-form-container" aria-labelledby="contact-form-title">
            <div className="form-header">
              <h2 id="contact-form-title">{isFirstTask ? 'Describe your task' : 'Tell us about your application'}</h2>
              <p>{isFirstTask ? 'New clients can request one task of up to two hours. Tell us what’s happening and what outcome you need.' : estimateMessage ? 'Your estimate is already in the message below. Add details about your application and priorities.' : referral ? `Share your goals, current setup and priorities for your ${referral.focus}.` : 'Share your current setup, priorities and any handover concerns.'}</p>
            </div>
            <div className="modern-form"><ContactForm isFirstTask={isFirstTask} referral={referral} estimateMessage={estimateMessage} /></div>
          </div>
        </div>
      </section>

      <ClientTrust />

      <section className="contact-options-section has-vertical-paddings">
        <div className="inner">
          <div className="contact-options">
            <div className="contact-option">
              <div className="contact-icon">
                <Image src="/img/icons/support.svg" alt="Schedule" width="24" height="24" />
              </div>
              <div className="contact-info">
                <h3>Discuss your Rails application</h3>
                <p>Book a free call to discuss your application and next steps</p>
                <a className="button primary" href="https://calendly.com/andrei-kaleshka/30min" target="_blank" rel="noopener noreferrer nofollow">
                  Discuss your Rails application
                </a>
              </div>
            </div>
            <div className="contact-option">
              <div className="contact-icon">
                <Image src="/img/icons/email.svg" alt="Email" width="24" height="24" />
              </div>
              <div className="contact-info">
                <h3>Send us an Email</h3>
                <p>Reach out directly for detailed inquiries</p>
                <a href="mailto:call@widefix.com" className="button secondary">
                  call@widefix.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="reviews has-vertical-paddings" aria-labelledby="contact-reviews-title">
        <div className="inner">
          <header>
            <h2 id="contact-reviews-title">Read what our <span>clients</span> have to say</h2>
          </header>
          <div className="slider-wrapper">
            <ClutchWidget />
          </div>
        </div>
      </section>

      <section className="rails-section rails-tinted contact-global-reach" aria-labelledby="global-reach-title">
        <div className="inner">
          <h2 id="global-reach-title">Global Expertise, Local Understanding</h2>
          <p className="rails-intro">
            We work with clients across the globe, bringing world-class software development expertise to businesses in every corner of the world.
          </p>
          <div className="rails-card-grid">
            {[
              { region: 'Americas', countries: [['🇺🇸', 'United States'], ['🇨🇦', 'Canada'], ['🇲🇽', 'Mexico'], ['🇧🇷', 'Brazil'], ['🇦🇷', 'Argentina']] },
              { region: 'Europe', countries: [['🇬🇧', 'United Kingdom'], ['🇩🇪', 'Germany'], ['🇫🇷', 'France'], ['🇳🇱', 'Netherlands'], ['🇵🇱', 'Poland']] },
              { region: 'Asia Pacific', countries: [['🇦🇺', 'Australia'], ['🇳🇿', 'New Zealand'], ['🇸🇬', 'Singapore'], ['🇯🇵', 'Japan']] },
            ].map(({ region, countries }) => (
              <div className="rails-card" key={region}>
                <h3>{region}</h3>
                <ul className="contact-country-list">
                  {countries.map(([flag, country]) => (
                    <li key={country}>
                      <span className="contact-country-flag" aria-hidden="true">{flag}</span>
                      <span>{country}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>


    </>
  )
}
