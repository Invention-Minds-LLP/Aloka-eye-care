import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CLINIC } from '../pages/home/home.content';

/**
 * Tablets and desktops: a stack of quick actions fixed to the right edge of every page
 * (book, call, WhatsApp, second opinion). On phones it is slimmer, with short labels.
 */
@Component({
  selector: 'app-side-actions',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="side" aria-label="Quick contact">
      <a class="side__a side__a--book" [href]="clinic.bookingHref" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M3.5 9.5h17M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M8 13h2M11 13h2M14 13h2M8 16.2h2M11 16.2h2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>
        <span class="side__long">Book an Appointment</span><span class="side__short">Book</span>
      </a>
      <a class="side__a side__a--call" [href]="clinic.phoneHref">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" fill="currentColor"/></svg>
        <span class="side__long">{{ phone }}</span><span class="side__short">Call</span>
      </a>
      <a class="side__a side__a--wa" [href]="clinic.whatsappHref" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M9 8.3c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.7 1.1 1.5 1.9 2.7 2.4.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.6-.1l1.6.7c.2.1.3.3.3.5 0 .9-.7 1.7-1.7 1.8-.9.1-2.4-.2-4.2-1.7-1.6-1.4-2.4-3-2.6-3.9-.2-.9.1-1.6.4-2.2Z" fill="currentColor"/></svg>
        <span>WhatsApp</span>
      </a>
      <a class="side__a side__a--second" [href]="secondOpinionHref" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3v6a4 4 0 0 0 8 0V3M6 3H4.5M14 3h1.5M10 13v2.5a4.5 4.5 0 0 0 9 0V13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="19" cy="11" r="2" fill="none" stroke="currentColor" stroke-width="1.9"/></svg>
        <span class="side__long">Second Opinion</span><span class="side__short">2nd Opinion</span>
      </a>
    </nav>
  `,
  styles: `
    :host { display: none; }
    @media (min-width: 701px) {
      :host { display: block; }
      .side {
        position: fixed; right: 0; top: 50%; z-index: 55; translate: 0 -50%;
        display: grid; width: 6.4rem;
        border-radius: 14px 0 0 14px; overflow: hidden;
        box-shadow: 0 24px 50px -24px rgb(10 50 52 / 0.7);
      }
      .side__a {
        display: grid; justify-items: center; gap: 0.35rem;
        padding: 0.85rem 0.45rem;
        color: #fff; text-decoration: none; text-align: center;
        font-size: 0.78rem; font-weight: 700; line-height: 1.2;
        transition: filter 0.2s, padding 0.25s var(--ease-out);
      }
      .side__a:hover, .side__a:focus-visible { filter: brightness(1.12); }
      .side__a:focus-visible { outline: 3px solid var(--orange); outline-offset: -3px; }
      svg { width: 1.6rem; height: 1.6rem; }
      .side__a--book { background: var(--teal-3); }
      .side__a--call { background: var(--teal-2); font-size: 0.74rem; }
      .side__a--wa { background: var(--teal); }
      .side__a--second { background: var(--orange); }
    }
    /* phones: the same strip, slimmer, with short labels */
    @media (max-width: 700px) {
      :host { display: block; }
      .side {
        position: fixed; right: 0; top: 50%; z-index: 55; translate: 0 -50%;
        display: grid; width: 3.7rem;
        border-radius: 12px 0 0 12px; overflow: hidden;
        box-shadow: 0 18px 40px -20px rgb(10 50 52 / 0.75);
      }
      .side__a {
        display: grid; justify-items: center; gap: 0.2rem;
        padding: 0.6rem 0.25rem;
        color: #fff; text-decoration: none; text-align: center;
        font-size: 0.62rem; font-weight: 700; line-height: 1.15;
      }
      .side__a:focus-visible { outline: 3px solid var(--orange); outline-offset: -3px; }
      svg { width: 1.3rem; height: 1.3rem; }
      .side__long { display: none; }
      .side__a--book { background: var(--teal-3); }
      .side__a--call { background: var(--teal-2); }
      .side__a--wa { background: var(--teal); }
      .side__a--second { background: var(--orange); }
    }
    @media (min-width: 701px) {
      .side__short { display: none; }
    }
    @media (min-width: 701px) and (max-height: 620px) {
      .side__a { padding: 0.55rem 0.4rem; }
      svg { width: 1.3rem; height: 1.3rem; }
    }
    @media print { :host { display: none; } }
  `,
})
export class SideActions {
  protected readonly clinic = CLINIC;
  protected readonly phone = CLINIC.phoneDisplay.replace('+91 ', '');
  protected readonly secondOpinionHref =
    'https://wa.me/917416427503?text=' +
    encodeURIComponent("Hello Dr. Aloka's Eye Care, I'd like a second opinion. I can share my previous eye reports.");
}
