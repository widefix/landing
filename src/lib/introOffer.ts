export const firstTask = 'first-task';

export function trackOffer(event: 'intro_offer_hero_click' | 'intro_offer_section_click' | 'intro_offer_pricing_click' | 'intro_offer_form_submit') {
  const analytics = window as Window & { dataLayer?: object[] };
  (analytics.dataLayer ??= []).push({ event });
}
