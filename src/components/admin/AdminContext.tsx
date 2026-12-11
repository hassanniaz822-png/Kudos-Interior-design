'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  buildInitialAdminState,
  buildInitialHeroSlides,
  buildInitialSiteContent,
} from '@/data/adminSeedData';
import type {
  AdminHeroSlide,
  AdminInquiry,
  AdminMediaAsset,
  AdminSiteContent,
  AdminWorkspaceState,
  InquiryStatus,
} from '@/types/admin';
import type { ProjectItem, TestimonialItem } from '@/types/content';

const STORAGE_KEY = 'kudos_admin_workspace_v1';

interface AdminContextValue {
  state: AdminWorkspaceState;
  isHydrated: boolean;
  lastSavedNote: string | null;
  clearLastSavedNote: () => void;
  updateSlide: (id: string, patch: Partial<AdminHeroSlide>) => void;
  addSlide: (slide: Omit<AdminHeroSlide, 'id'>) => string;
  deleteSlide: (id: string) => void;
  moveSlide: (id: string, direction: 'up' | 'down') => void;
  resetSlides: () => void;
  updateSiteContent: (next: AdminSiteContent) => void;
  resetSiteContent: () => void;
  addMediaAsset: (asset: Omit<AdminMediaAsset, 'id'>) => AdminMediaAsset;
  updateMediaAsset: (
    id: string,
    patch: Partial<Pick<AdminMediaAsset, 'url' | 'alt' | 'label' | 'category'>>,
    propagateUrl?: boolean
  ) => void;
  deleteMediaAsset: (id: string) => void;
  addProject: (project: Omit<ProjectItem, 'id'>) => void;
  updateProject: (id: string, patch: Partial<ProjectItem>) => void;
  deleteProject: (id: string) => void;
  addTestimonial: (testimonial: Omit<TestimonialItem, 'id'>) => void;
  updateTestimonial: (id: string, patch: Partial<TestimonialItem>) => void;
  deleteTestimonial: (id: string) => void;
  updateInquiryStatus: (id: string, status: InquiryStatus) => void;
  resetAllToDefaults: () => void;
}

const AdminContext = createContext<AdminContextValue | null>(null);

export function AdminStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AdminWorkspaceState>(() =>
    buildInitialAdminState()
  );
  const [isHydrated, setIsHydrated] = useState(false);
  const [lastSavedNote, setLastSavedNote] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<AdminWorkspaceState>;
        const defaults = buildInitialAdminState();
        setState({
          slides: Array.isArray(parsed.slides) ? parsed.slides : defaults.slides,
          mediaAssets: Array.isArray(parsed.mediaAssets)
            ? parsed.mediaAssets
            : defaults.mediaAssets,
          projects: Array.isArray(parsed.projects)
            ? parsed.projects
            : defaults.projects,
          testimonials: Array.isArray(parsed.testimonials)
            ? parsed.testimonials
            : defaults.testimonials,
          inquiries: Array.isArray(parsed.inquiries)
            ? parsed.inquiries
            : defaults.inquiries,
          siteContent: parsed.siteContent ?? defaults.siteContent,
        });
      }
    } catch {
      setState(buildInitialAdminState());
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues gracefully in preview mode
    }
  }, [state, isHydrated]);

  const notify = useCallback((message: string) => {
    setLastSavedNote(message);
  }, []);

  const clearLastSavedNote = useCallback(() => {
    setLastSavedNote(null);
  }, []);

  const updateSlide = useCallback(
    (id: string, patch: Partial<AdminHeroSlide>) => {
      setState((prev) => ({
        ...prev,
        slides: prev.slides.map((s) => (s.id === id ? { ...s, ...patch } : s)),
      }));
      notify('Hero slide updated in local preview state.');
    },
    [notify]
  );

  const addSlide = useCallback(
    (slide: Omit<AdminHeroSlide, 'id'>) => {
      const id = `hero-slide-${Date.now()}`;
      setState((prev) => ({
        ...prev,
        slides: [...prev.slides, { ...slide, id }],
      }));
      notify('New hero slide added to slider list.');
      return id;
    },
    [notify]
  );

  const deleteSlide = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        slides: prev.slides.filter((s) => s.id !== id),
      }));
      notify('Hero slide removed.');
    },
    [notify]
  );

  const moveSlide = useCallback(
    (id: string, direction: 'up' | 'down') => {
      setState((prev) => {
        const index = prev.slides.findIndex((s) => s.id === id);
        if (index === -1) return prev;
        const targetIndex = direction === 'up' ? index - 1 : index + 1;
        if (targetIndex < 0 || targetIndex >= prev.slides.length) return prev;
        const nextSlides = [...prev.slides];
        const [moved] = nextSlides.splice(index, 1);
        nextSlides.splice(targetIndex, 0, moved);
        return { ...prev, slides: nextSlides };
      });
      notify('Hero slide order updated.');
    },
    [notify]
  );

  const resetSlides = useCallback(() => {
    setState((prev) => ({
      ...prev,
      slides: buildInitialHeroSlides(),
    }));
    notify('Hero slides restored to initial 6-slide defaults.');
  }, [notify]);

  const updateSiteContent = useCallback(
    (next: AdminSiteContent) => {
      setState((prev) => ({
        ...prev,
        siteContent: next,
      }));
      notify('Site copy and showroom details saved to local preview state.');
    },
    [notify]
  );

  const resetSiteContent = useCallback(() => {
    setState((prev) => ({
      ...prev,
      siteContent: buildInitialSiteContent(),
    }));
    notify('Site text restored to defaults.');
  }, [notify]);

  const addMediaAsset = useCallback(
    (asset: Omit<AdminMediaAsset, 'id'>): AdminMediaAsset => {
      const created: AdminMediaAsset = {
        ...asset,
        id: `custom-${Date.now()}`,
        isCustom: true,
      };
      setState((prev) => ({
        ...prev,
        mediaAssets: [created, ...prev.mediaAssets],
      }));
      notify(`Added "${created.label}" to media library.`);
      return created;
    },
    [notify]
  );

  const updateMediaAsset = useCallback(
    (
      id: string,
      patch: Partial<Pick<AdminMediaAsset, 'url' | 'alt' | 'label' | 'category'>>,
      propagateUrl = true
    ) => {
      setState((prev) => {
        const existing = prev.mediaAssets.find((item) => item.id === id);
        if (!existing) return prev;
        const oldUrl = existing.url;
        const newUrl = patch.url ?? oldUrl;
        const newAlt = patch.alt ?? existing.alt;

        return {
          ...prev,
          mediaAssets: prev.mediaAssets.map((item) =>
            item.id === id ? { ...item, ...patch } : item
          ),
          slides:
            propagateUrl && newUrl !== oldUrl
              ? prev.slides.map((slide) =>
                  slide.imageUrl === oldUrl
                    ? { ...slide, imageUrl: newUrl, imageAlt: newAlt }
                    : slide
                )
              : prev.slides,
          projects:
            propagateUrl && newUrl !== oldUrl
              ? prev.projects.map((project) =>
                  project.imageUrl === oldUrl
                    ? { ...project, imageUrl: newUrl, imageAlt: newAlt }
                    : project
                )
              : prev.projects,
        };
      });
      notify('Media asset updated.');
    },
    [notify]
  );

  const deleteMediaAsset = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        mediaAssets: prev.mediaAssets.filter((item) => item.id !== id),
      }));
      notify('Media entry removed from library.');
    },
    [notify]
  );

  const addProject = useCallback(
    (project: Omit<ProjectItem, 'id'>) => {
      const id = `project-${Date.now()}`;
      setState((prev) => ({
        ...prev,
        projects: [{ ...project, id }, ...prev.projects],
      }));
      notify('Project added to portfolio manager.');
    },
    [notify]
  );

  const updateProject = useCallback(
    (id: string, patch: Partial<ProjectItem>) => {
      setState((prev) => ({
        ...prev,
        projects: prev.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
      }));
      notify('Project details updated.');
    },
    [notify]
  );

  const deleteProject = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        projects: prev.projects.filter((p) => p.id !== id),
      }));
      notify('Project removed.');
    },
    [notify]
  );

  const addTestimonial = useCallback(
    (testimonial: Omit<TestimonialItem, 'id'>) => {
      const id = `testimonial-${Date.now()}`;
      setState((prev) => ({
        ...prev,
        testimonials: [{ ...testimonial, id }, ...prev.testimonials],
      }));
      notify('Client review added.');
    },
    [notify]
  );

  const updateTestimonial = useCallback(
    (id: string, patch: Partial<TestimonialItem>) => {
      setState((prev) => ({
        ...prev,
        testimonials: prev.testimonials.map((t) =>
          t.id === id ? { ...t, ...patch } : t
        ),
      }));
      notify('Testimonial updated.');
    },
    [notify]
  );

  const deleteTestimonial = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        testimonials: prev.testimonials.filter((t) => t.id !== id),
      }));
      notify('Testimonial removed.');
    },
    [notify]
  );

  const updateInquiryStatus = useCallback(
    (id: string, status: InquiryStatus) => {
      setState((prev) => ({
        ...prev,
        inquiries: prev.inquiries.map((inq) =>
          inq.id === id ? { ...inq, status } : inq
        ),
      }));
      notify(`Inquiry status changed to ${status}.`);
    },
    [notify]
  );

  const resetAllToDefaults = useCallback(() => {
    const fresh = buildInitialAdminState();
    setState(fresh);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    notify('Workspace reset to default Kudos dataset.');
  }, [notify]);

  const value = useMemo<AdminContextValue>(
    () => ({
      state,
      isHydrated,
      lastSavedNote,
      clearLastSavedNote,
      updateSlide,
      addSlide,
      deleteSlide,
      moveSlide,
      resetSlides,
      updateSiteContent,
      resetSiteContent,
      addMediaAsset,
      updateMediaAsset,
      deleteMediaAsset,
      addProject,
      updateProject,
      deleteProject,
      addTestimonial,
      updateTestimonial,
      deleteTestimonial,
      updateInquiryStatus,
      resetAllToDefaults,
    }),
    [
      state,
      isHydrated,
      lastSavedNote,
      clearLastSavedNote,
      updateSlide,
      addSlide,
      deleteSlide,
      moveSlide,
      resetSlides,
      updateSiteContent,
      resetSiteContent,
      addMediaAsset,
      updateMediaAsset,
      deleteMediaAsset,
      addProject,
      updateProject,
      deleteProject,
      addTestimonial,
      updateTestimonial,
      deleteTestimonial,
      updateInquiryStatus,
      resetAllToDefaults,
    ]
  );

  return (
    <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error('useAdmin must be used inside AdminStateProvider');
  }
  return ctx;
}
