'use client';

import Link from 'next/link';
import LinkIndicator from '@/components/LinkIndicator';
import { firstTask, trackOffer } from '@/lib/introOffer';
import SituationIcon from './SituationIcon';

const href = `/contact?offer=${firstTask}`;

export default function IntroductoryOffer() {
  return (
    <section className="rails-card rails-maintenance-budget">
      <h2>Try WideFix for $200</h2>
      <p>New clients can start with one small Rails task. We’ll confirm the scope before you pay. No monthly commitment.</p>
      <Link className="rails-text-link" href={href} onClick={() => trackOffer('intro_offer_hero_click')}>
        Tell us about your problem <LinkIndicator />
      </Link>
    </section>
  );
}

export function FirstTaskPricing() {
  return (
    <article className="rails-card rails-pricing-terms">
      <div className="rails-situation-heading">
        <SituationIcon kind="review" />
        <h3>One Rails task for $200 USD</h3>
      </div>
      <p>This fixed price is available once per new client, with no monthly commitment. A senior Rails engineer spends up to two hours on one task, such as investigating a production error, optimizing a SQL query or reviewing a pull request.</p>
      <p>We’ll agree on the deliverable before you pay. If the task is too large, we’ll suggest a smaller first step or give you a separate estimate.</p>
      <Link className="rails-text-link" href={href} onClick={() => trackOffer('intro_offer_pricing_click')}>
        Describe your first task <LinkIndicator />
      </Link>
    </article>
  );
}

export function FirstTaskSteps() {
  return (
    <section className="rails-section rails-tinted" id="try-widefix" aria-labelledby="first-task-title">
      <div className="inner">
        <p className="rails-eyebrow">One-time offer for new clients</p>
        <h2 id="first-task-title">Start with one small task</h2>
        <p className="rails-intro">See how we work on your own Rails app. For a fixed $200, you get up to two hours with a senior Rails engineer, with no monthly commitment.</p>
        <div className="rails-card-grid">
          {([
            ['communication', 'Describe your problem', 'Tell us about a bug, a slow SQL query or a recurring production error. You can also ask for a second opinion or a review of a pull request, including AI-generated code.'],
            ['priorities', 'Agree on the scope', 'We’ll confirm what we can deliver before you pay. If the task is too large, we’ll suggest a smaller first step or quote the larger job separately.'],
            ['review', 'See how we work', 'Your engineer will complete the agreed work and explain the result. For a bug fix, we’ll walk you through the change. For an investigation, we’ll share our findings and recommended next steps.'],
          ] as const).map(([kind, title, description]) => (
            <article key={kind} className="rails-card">
              <div className="rails-situation-heading"><SituationIcon kind={kind} /><h3>{title}</h3></div>
              <p>{description}</p>
            </article>
          ))}
        </div>
        <div className="rails-actions">
          <Link className="button primary" href={href} onClick={() => trackOffer('intro_offer_section_click')}>
            Describe your problem <LinkIndicator />
          </Link>
        </div>
      </div>
    </section>
  );
}
