import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, NgZone, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { PROFILE, SECTIONS } from './data/profile';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AppComponent implements AfterViewInit, OnDestroy {
  readonly profile = PROFILE;
  readonly year = new Date().getFullYear();
  activeSection = SECTIONS[0].id;

  private observer?: IntersectionObserver;
  private onPointerMove = (e: PointerEvent) => {
    this.host.nativeElement.style.setProperty('--spot-x', `${e.clientX}px`);
    this.host.nativeElement.style.setProperty('--spot-y', `${e.clientY}px`);
  };

  constructor(
    private host: ElementRef<HTMLElement>,
    private zone: NgZone,
    private cdr: ChangeDetectorRef
  ) {}

  ngAfterViewInit(): void {
    // Fora da zona do Angular para não disparar change detection a cada evento.
    this.zone.runOutsideAngular(() => {
      window.addEventListener('pointermove', this.onPointerMove, { passive: true });

      // Scroll-spy: marca no menu a seção que está no meio da tela.
      this.observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.find((e) => e.isIntersecting);
          if (visible && visible.target.id !== this.activeSection) {
            this.activeSection = visible.target.id;
            this.zone.run(() => this.cdr.markForCheck());
          }
        },
        { rootMargin: '-45% 0px -50% 0px' }
      );
      SECTIONS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el) this.observer!.observe(el);
      });
    });
  }

  ngOnDestroy(): void {
    window.removeEventListener('pointermove', this.onPointerMove);
    this.observer?.disconnect();
  }
}
