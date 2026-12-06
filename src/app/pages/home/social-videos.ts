import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject, signal, viewChildren } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { SOCIAL } from '../pages.content';
import { CLINIC } from './home.content';

interface Feed {
  key: 'instagram' | 'youtube';
  label: string;
  handle: string;
  href: string;
  cta: string;
  src: SafeResourceUrl | null;
}

/**
 * Dr. Aloka's videos from Instagram and YouTube. Each feed is an Elfsight widget (CLINIC.elfsightInstagramApp /
 * elfsightYoutubeApp) in a lazy iframe of public/embed/google-reviews.html, which reports its height.
 * Until a widget ID is set, the section still shows the two profile cards.
 */
@Component({
  selector: 'app-social-videos',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="sv" id="videos" aria-labelledby="videos-title">
      <div class="wrap">
        <p class="eyebrow">Videos</p>
        <h2 id="videos-title">Watch Dr. Aloka explain children’s eye care</h2>
        <p class="sv__lede">Short videos on squint, lazy eye, myopia and what happens at an eye check, on Instagram and YouTube.</p>

        <ul class="sv__cards">
          @for (f of feeds; track f.key) {
            <li>
              <a [class]="'sv__card sv__card--' + f.key" [href]="f.href" target="_blank" rel="noopener">
                <span class="sv__ic" aria-hidden="true">
                  @if (f.key === 'instagram') {
                    <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor"/></svg>
                  } @else {
                    <svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor"/><path d="M10 9v6l5.2-3L10 9Z" fill="#fff"/></svg>
                  }
                </span>
                <span class="sv__txt">
                  <b>{{ f.label }}</b>
                  <span>{{ f.handle }}</span>
                </span>
                <span class="sv__go">{{ f.cta }} <span aria-hidden="true">→</span></span>
              </a>
            </li>
          }
        </ul>

        @for (f of feeds; track f.key) {
          @if (f.src) {
            <div class="sv__feed">
              <iframe #frame [src]="f.src" [title]="f.label + ' videos of Dr. Aloka’s Eye Care'" loading="lazy" [style.height.px]="heights()[f.key]"></iframe>
            </div>
          }
        }
      </div>
    </section>
  `,
  styles: `
    :host { display: block; }
    .sv { background: var(--paper); padding-block: clamp(3.5rem, 8vw, 6rem); }
    h2 { margin-top: 0.9rem; font-size: var(--step-1); max-width: 20ch; }
    .sv__lede { margin-top: 0.8rem; max-width: 58ch; font-size: var(--step-3); line-height: 1.6; color: var(--ink-soft); }
    .sv__cards { list-style: none; margin: clamp(1.8rem, 4vw, 2.6rem) 0 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.25rem; }
    .sv__card {
      display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 1rem;
      padding: 1.3rem 1.4rem; border-radius: 20px; color: #fff; text-decoration: none;
      box-shadow: 0 30px 50px -36px rgb(10 70 73 / 0.8);
      transition: transform 0.35s var(--ease-out), box-shadow 0.35s var(--ease-out);
    }
    .sv__card:hover { transform: translateY(-4px); box-shadow: 0 36px 60px -34px rgb(10 70 73 / 0.9); }
    .sv__card--instagram { background: linear-gradient(135deg, #0f6b6e 0%, #0b5557 55%, #c2551a 140%); }
    .sv__card--youtube { background: linear-gradient(135deg, #16252c 0%, #0f3d40 70%, #0f6b6e 130%); }
    .sv__ic { display: grid; place-items: center; width: 3.2rem; height: 3.2rem; border-radius: 14px; background: rgb(255 255 255 / 0.14); }
    .sv__card--youtube .sv__ic { color: #ff3b30; background: #fff; }
    .sv__ic svg { width: 1.7rem; height: 1.7rem; }
    .sv__txt { display: grid; gap: 0.15rem; }
    .sv__txt b { font-size: 1.15rem; font-weight: 800; }
    .sv__txt span { color: #d7ecea; font-size: var(--step-small); overflow-wrap: anywhere; }
    .sv__go { font-weight: 700; white-space: nowrap; }
    .sv__feed { margin-top: 1.5rem; padding: clamp(0.5rem, 2vw, 1.25rem); border-radius: 20px; background: var(--cream); box-shadow: inset 0 0 0 1px var(--line); }
    .sv__feed iframe { display: block; width: 100%; border: 0; transition: height 0.3s var(--ease-out); }
    @media (max-width: 760px) {
      .sv__cards { grid-template-columns: minmax(0, 1fr); }
      .sv__card { grid-template-columns: auto minmax(0, 1fr); }
      .sv__go { grid-column: 2; }
    }
  `,
})
export class SocialVideos {
  private readonly sanitizer = inject(DomSanitizer);
  /** A fixed, first-party address: our own embed page, with the clinic's widget ID. */
  private embed(id: string): SafeResourceUrl | null {
    return id ? this.sanitizer.bypassSecurityTrustResourceUrl('/embed/google-reviews.html?theme=light&app=' + encodeURIComponent(id)) : null;
  }
  protected readonly feeds: Feed[] = [
    { key: 'instagram', label: 'Instagram', handle: '@dralokaseyecare', href: SOCIAL.instagram, cta: 'Watch reels', src: this.embed(CLINIC.elfsightInstagramApp) },
    { key: 'youtube', label: 'YouTube', handle: 'Dr Aloka’s Eye Care',href: SOCIAL.youtube, cta: 'Watch videos', src: this.embed(CLINIC.elfsightYoutubeApp) },
  ];
  protected readonly heights = signal<Record<Feed['key'], number>>({ instagram: 620, youtube: 620 });
  private readonly frames = viewChildren<ElementRef<HTMLIFrameElement>>('frame');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const onMessage = (e: MessageEvent) => {
        if (e.origin !== location.origin || e.data?.type !== 'reviews-height') return;
        const live = this.feeds.filter((f) => f.src);
        const i = this.frames().findIndex((fr) => fr.nativeElement.contentWindow === e.source);
        const h = Number(e.data.height);
        if (i < 0 || !(h > 0 && h < 20000)) return;
        this.heights.update((o) => ({ ...o, [live[i].key]: h }));
      };
      window.addEventListener('message', onMessage);
      destroyRef.onDestroy(() => window.removeEventListener('message', onMessage));
    });
  }
}
