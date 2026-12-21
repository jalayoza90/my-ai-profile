import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { App } from './app';

describe('App portfolio', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  it('renders the portfolio introduction and main sections', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('h1')?.textContent).toContain('Building scalable software.');
    expect(element.querySelector('#experience')).toBeTruthy();
    expect(element.querySelector('#projects')).toBeTruthy();
    expect(element.querySelector('#testimonials')).toBeTruthy();
    expect(element.querySelector('#contact')).toBeTruthy();
    expect(element.querySelector('.portrait')?.getAttribute('src')).toBe('/assets/jalay-oza.jpg');
    expect(element.querySelector<HTMLAnchorElement>('#testimonials a')?.href).toContain(
      'upwork.com/freelancers/~017d3eba6500b191c8',
    );
    expect(
      Array.from(element.querySelectorAll<HTMLAnchorElement>('#testimonials a')).some((link) =>
        link.href.includes('freelancer.com/u/jalayoza?review_context_id=17003776'),
      ),
    ).toBe(true);
  });

  it('switches the color theme', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    element.querySelector<HTMLButtonElement>('[aria-label="Switch to light theme"]')?.click();
    fixture.detectChanges();

    expect(element.querySelector('.site-shell')?.getAttribute('data-theme')).toBe('light');
  });

  it('updates the skill list when a category is selected', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    const skillTabs = Array.from(
      element.querySelectorAll<HTMLButtonElement>(
        '[aria-label="Filter skills by category"] button',
      ),
    );
    expect(skillTabs[1]?.textContent?.trim()).toBe('AI tools');
    skillTabs.find((button) => button.textContent?.trim() === 'Frontend')?.click();
    fixture.detectChanges();

    expect(element.querySelector('.skill-results')?.textContent).toContain('TypeScript');
    expect(element.querySelector('.skill-results')?.textContent).toContain('PHP');
    expect(element.querySelector('.skill-results')?.textContent).not.toContain(
      'Technical Leadership',
    );
  });

  it('opens the mobile navigation and closes it after choosing a section', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    const menuButton = element.querySelector<HTMLButtonElement>('.menu-toggle');
    menuButton?.click();
    fixture.detectChanges();
    expect(menuButton?.getAttribute('aria-expanded')).toBe('true');
    expect(element.querySelector('#primary-navigation')?.classList.contains('is-open')).toBe(true);

    element.querySelector<HTMLAnchorElement>('#primary-navigation a[href="#about"]')?.click();
    fixture.detectChanges();
    expect(menuButton?.getAttribute('aria-expanded')).toBe('false');
  });

  it('copies the email address and announces success', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    element.querySelector<HTMLButtonElement>('.copy-actions button')?.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(writeText).toHaveBeenCalledWith('jalayoza@gmail.com');
    expect(element.querySelector('[role="status"]')?.textContent).toContain('copied to clipboard');
  });

  it('expands and collapses experience details', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    const currentRole = element.querySelector<HTMLButtonElement>('.experience-trigger');
    expect(currentRole?.getAttribute('aria-expanded')).toBe('true');
    currentRole?.click();
    fixture.detectChanges();

    expect(currentRole?.getAttribute('aria-expanded')).toBe('false');
    expect(element.querySelector('#experience-details-0')).toBeNull();
  });

  it('opens a project details dialog', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    const dialog = element.querySelector<HTMLDialogElement>('.project-dialog');
    const showModal = vi.fn(() => {
      if (dialog) {
        dialog.open = true;
      }
    });
    const close = vi.fn(() => {
      if (dialog) {
        dialog.open = false;
        dialog.dispatchEvent(new Event('close'));
      }
    });
    if (dialog) {
      Object.defineProperties(dialog, {
        showModal: { configurable: true, value: showModal },
        close: { configurable: true, value: close },
      });
    }

    element.querySelector<HTMLButtonElement>('.project-details-button')?.click();
    fixture.detectChanges();

    expect(showModal).toHaveBeenCalledOnce();
    expect(element.querySelector('.project-dialog')?.textContent).toContain('Talk To Tucker');

    element.querySelector<HTMLButtonElement>('.dialog-close')?.click();
    fixture.detectChanges();
    expect(close).toHaveBeenCalledOnce();
  });
});
