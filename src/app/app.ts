import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  Renderer2,
  ViewChild,
  computed,
  signal,
} from '@angular/core';
import {
  experienceEntries,
  freelancerReviewUrl,
  navigationItems,
  personalWebsites,
  portfolioProjects,
  PortfolioProject,
  SkillCategory,
  skillCategories,
  socialProfiles,
  upworkProfileUrl,
} from './portfolio-data';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App implements AfterViewInit, OnDestroy {
  @ViewChild('projectDialog') private projectDialog?: ElementRef<HTMLDialogElement>;

  protected readonly navigationItems = navigationItems;
  protected readonly skillCategories = skillCategories;
  protected readonly experienceEntries = experienceEntries;
  protected readonly projects = portfolioProjects;
  protected readonly socialProfiles = socialProfiles;
  protected readonly personalWebsites = personalWebsites;
  protected readonly freelancerReviewUrl = freelancerReviewUrl;
  protected readonly upworkProfileUrl = upworkProfileUrl;
  protected readonly roleLabels = [
    'Senior Technical Lead',
    'Software Architect',
    'Full Stack Developer',
    'AI-Assisted Developer',
  ];

  protected readonly theme = signal<'dark' | 'light'>('dark');
  protected readonly menuOpen = signal(false);
  protected readonly activeSection = signal('home');
  protected readonly activeSkillCategory = signal('core');
  protected readonly expandedExperience = signal(0);
  protected readonly activeProject = signal<PortfolioProject | null>(null);
  protected readonly roleIndex = signal(0);
  protected readonly announcement = signal('');
  protected readonly currentYear = new Date().getFullYear();
  protected readonly visibleSkills = computed(
    () =>
      this.skillCategories.find((category) => category.id === this.activeSkillCategory())?.skills ??
      [],
  );

  private roleTimer?: number;
  private announcementTimer?: number;
  private sectionObserver?: IntersectionObserver;
  private revealObserver?: IntersectionObserver;

  constructor(private readonly renderer: Renderer2) {}

  ngAfterViewInit(): void {
    this.restoreTheme();
    this.observeSections();
    this.observeRevealItems();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.roleTimer = window.setInterval(() => {
        this.roleIndex.update((index) => (index + 1) % this.roleLabels.length);
      }, 3200);
    }
  }

  ngOnDestroy(): void {
    if (this.roleTimer !== undefined) {
      window.clearInterval(this.roleTimer);
    }
    if (this.announcementTimer !== undefined) {
      window.clearTimeout(this.announcementTimer);
    }
    this.sectionObserver?.disconnect();
    this.revealObserver?.disconnect();
  }

  protected toggleTheme(): void {
    const nextTheme = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(nextTheme);
    try {
      window.localStorage.setItem('jalay-portfolio-theme', nextTheme);
    } catch {
      // The portfolio remains usable when browser storage is disabled.
    }
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected selectSkillCategory(category: SkillCategory): void {
    this.activeSkillCategory.set(category.id);
  }

  protected toggleExperience(index: number): void {
    this.expandedExperience.update((current) => (current === index ? -1 : index));
  }

  protected openProject(project: PortfolioProject): void {
    this.activeProject.set(project);
    const dialog = this.projectDialog?.nativeElement;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }

  protected closeProject(): void {
    const dialog = this.projectDialog?.nativeElement;
    if (dialog?.open) {
      dialog.close();
    } else {
      this.activeProject.set(null);
    }
  }

  protected closeProjectOnBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeProject();
    }
  }

  protected copyContact(kind: 'email' | 'phone'): void {
    const value = kind === 'email' ? 'jalayoza@gmail.com' : '+91-9377343556';
    const label = kind === 'email' ? 'Email address' : 'Phone number';

    if (!navigator.clipboard?.writeText) {
      this.announce(`${label} could not be copied in this browser.`);
      return;
    }

    navigator.clipboard
      .writeText(value)
      .then(() => this.announce(`${label} copied to clipboard.`))
      .catch(() => this.announce(`Could not copy the ${label.toLowerCase()}.`));
  }

  private restoreTheme(): void {
    try {
      const savedTheme = window.localStorage.getItem('jalay-portfolio-theme');
      if (savedTheme === 'light' || savedTheme === 'dark') {
        this.theme.set(savedTheme);
      }
    } catch {
      // Use the default dark theme when browser storage is disabled.
    }
  }

  private announce(message: string): void {
    this.announcement.set(message);
    if (this.announcementTimer !== undefined) {
      window.clearTimeout(this.announcementTimer);
    }
    this.announcementTimer = window.setTimeout(() => this.announcement.set(''), 3200);
  }

  private observeSections(): void {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    this.sectionObserver = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio);
        const activeId = visibleSections[0]?.target.id;
        if (activeId) {
          this.activeSection.set(activeId);
        }
      },
      { rootMargin: '-18% 0px -62% 0px', threshold: [0, 0.1, 0.35, 0.65, 1] },
    );

    document.querySelectorAll<HTMLElement>('main section[id]').forEach((section) => {
      this.sectionObserver?.observe(section);
    });
  }

  private observeRevealItems(): void {
    if (typeof IntersectionObserver === 'undefined') {
      document
        .querySelectorAll('.reveal')
        .forEach((element) => this.renderer.addClass(element, 'is-visible'));
      return;
    }

    this.revealObserver = new IntersectionObserver(
      (entries, observer) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.renderer.addClass(entry.target, 'is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 },
    );

    document
      .querySelectorAll('.reveal')
      .forEach((element) => this.revealObserver?.observe(element));
  }
}
