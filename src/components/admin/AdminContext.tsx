'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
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
  AdminMediaAsset,
  AdminSiteContent,
  AdminWorkspaceState,
  InquiryStatus,
} from '@/types/admin';
import type { ProjectItem, TestimonialItem } from '@/types/content';

interface AdminContextValue {
  state: AdminWorkspaceState;
  storageMode: 'database' | 'preview';
  cloudinaryConfigured: boolean;
  isHydrated: boolean;
  lastSavedNote: string | null;
  clearLastSavedNote: () => void;
  updateSlide: (id: string, patch: Partial<AdminHeroSlide>) => void;
  addSlide: (slide: Omit<AdminHeroSlide, 'id'>) => Promise<string>;
  deleteSlide: (id: string) => Promise<void>;
  moveSlide: (id: string, direction: 'up' | 'down') => Promise<void>;
  resetSlides: () => Promise<void>;
  updateSiteContent: (next: AdminSiteContent) => Promise<void>;
  resetSiteContent: () => Promise<void>;
  addMediaAsset: (
    asset: Omit<AdminMediaAsset, 'id'>
  ) => Promise<AdminMediaAsset | null>;
  updateMediaAsset: (
    id: string,
    patch: Partial<
      Pick<AdminMediaAsset, 'url' | 'publicId' | 'alt' | 'label' | 'category'>
    >,
    propagateUrl?: boolean
  ) => Promise<void>;
  deleteMediaAsset: (id: string) => Promise<void>;
  addProject: (project: Omit<ProjectItem, 'id'>) => Promise<void>;
  updateProject: (id: string, patch: Partial<ProjectItem>) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  addTestimonial: (testimonial: Omit<TestimonialItem, 'id'>) => Promise<void>;
  updateTestimonial: (
    id: string,
    patch: Partial<TestimonialItem>
  ) => Promise<void>;
  deleteTestimonial: (id: string) => Promise<void>;
  updateInquiryStatus: (id: string, status: InquiryStatus) => Promise<void>;
  resetAllToDefaults: () => Promise<void>;
}

const AdminContext = createContext<AdminContextValue | null>(null);

export function AdminStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AdminWorkspaceState>(() =>
    buildInitialAdminState()
  );
  const [storageMode, setStorageMode] = useState<'database' | 'preview'>(
    'preview'
  );
  const [cloudinaryConfigured, setCloudinaryConfigured] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const [lastSavedNote, setLastSavedNote] = useState<string | null>(null);

  const slidePatchTimers = useRef<Record<string, number>>({});
  const pendingSlidePatches = useRef<Record<string, Partial<AdminHeroSlide>>>(
    {}
  );

  const notify = useCallback((message: string) => {
    setLastSavedNote(message);
  }, []);

  const clearLastSavedNote = useCallback(() => {
    setLastSavedNote(null);
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch('/api/admin/workspace', { cache: 'no-store' });
        if (!res.ok) return;
        const data = (await res.json()) as {
          mode?: 'database' | 'preview';
          cloudinaryConfigured?: boolean;
          workspace?: AdminWorkspaceState;
        };
        if (!active || !data.workspace) return;
        setState(data.workspace);
        if (data.mode) setStorageMode(data.mode);
        setCloudinaryConfigured(Boolean(data.cloudinaryConfigured));
      } catch {
        // Keep seeded defaults cleanly
      } finally {
        if (active) setIsHydrated(true);
      }
    })();

    return () => {
      active = false;
      Object.values(slidePatchTimers.current).forEach((timerId) =>
        window.clearTimeout(timerId)
      );
    };
  }, []);

  const flushSlidePatch = useCallback(
    async (id: string) => {
      const patch = pendingSlidePatches.current[id];
      delete pendingSlidePatches.current[id];
      if (!patch || Object.keys(patch).length === 0) return;

      try {
        const res = await fetch(`/api/admin/slides/${encodeURIComponent(id)}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(patch),
        });
        if (res.ok) {
          notify(
            storageMode === 'database'
              ? 'Hero slide saved to Neon PostgreSQL.'
              : 'Hero slide saved.'
          );
        } else {
          const err = (await res.json().catch(() => ({}))) as { error?: string };
          notify(err.error ?? 'Failed to save hero slide changes.');
        }
      } catch {
        notify('Network error while saving hero slide.');
      }
    },
    [notify, storageMode]
  );

  const updateSlide = useCallback(
    (id: string, patch: Partial<AdminHeroSlide>) => {
      setState((prev) => ({
        ...prev,
        slides: prev.slides.map((s) => (s.id === id ? { ...s, ...patch } : s)),
      }));

      pendingSlidePatches.current[id] = {
        ...pendingSlidePatches.current[id],
        ...patch,
      };

      if (slidePatchTimers.current[id]) {
        window.clearTimeout(slidePatchTimers.current[id]);
      }

      // Immediate save for visibility toggle, short debounce for typing
      const delay = Object.keys(patch).length === 1 && 'isActive' in patch ? 0 : 450;
      slidePatchTimers.current[id] = window.setTimeout(() => {
        void flushSlidePatch(id);
      }, delay);
    },
    [flushSlidePatch]
  );

  const addSlide = useCallback(
    async (slide: Omit<AdminHeroSlide, 'id'>): Promise<string> => {
      try {
        const res = await fetch('/api/admin/slides', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(slide),
        });
        const data = (await res.json().catch(() => ({}))) as {
          slide?: AdminHeroSlide;
          error?: string;
        };
        if (res.ok && data.slide) {
          const created = data.slide;
          setState((prev) => ({
            ...prev,
            slides: [...prev.slides, created],
          }));
          notify('New hero slide saved.');
          return created.id;
        }
        notify(data.error ?? 'Unable to create hero slide.');
      } catch {
        notify('Network error while adding hero slide.');
      }
      return state.slides[0]?.id ?? '';
    },
    [notify, state.slides]
  );

  const deleteSlide = useCallback(
    async (id: string) => {
      setState((prev) => ({
        ...prev,
        slides: prev.slides.filter((s) => s.id !== id),
      }));
      try {
        const res = await fetch(`/api/admin/slides/${encodeURIComponent(id)}`, {
          method: 'DELETE',
        });
        notify(res.ok ? 'Hero slide removed.' : 'Unable to delete hero slide.');
      } catch {
        notify('Network error while deleting hero slide.');
      }
    },
    [notify]
  );

  const moveSlide = useCallback(
    async (id: string, direction: 'up' | 'down') => {
      let orderedIds: string[] = [];
      setState((prev) => {
        const index = prev.slides.findIndex((s) => s.id === id);
        if (index === -1) return prev;
        const targetIndex = direction === 'up' ? index - 1 : index + 1;
        if (targetIndex < 0 || targetIndex >= prev.slides.length) return prev;
        const nextSlides = [...prev.slides];
        const [moved] = nextSlides.splice(index, 1);
        nextSlides.splice(targetIndex, 0, moved);
        orderedIds = nextSlides.map((s) => s.id);
        return { ...prev, slides: nextSlides };
      });

      if (orderedIds.length === 0) return;

      try {
        const res = await fetch('/api/admin/slides', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ orderedIds }),
        });
        if (res.ok) {
          notify('Hero slide order saved.');
        }
      } catch {
        notify('Failed to persist slide order.');
      }
    },
    [notify]
  );

  const resetSlides = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/slides', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'reset' }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        slides?: AdminHeroSlide[];
      };
      if (res.ok && data.slides) {
        setState((prev) => ({ ...prev, slides: data.slides! }));
        notify('Hero slides restored to initial 6-slide defaults.');
        return;
      }
    } catch {
      // fallback below
    }
    setState((prev) => ({ ...prev, slides: buildInitialHeroSlides() }));
    notify('Hero slides restored.');
  }, [notify]);

  const updateSiteContent = useCallback(
    async (next: AdminSiteContent) => {
      setState((prev) => ({ ...prev, siteContent: next }));
      try {
        const res = await fetch('/api/admin/content', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(next),
        });
        if (res.ok) {
          notify(
            storageMode === 'database'
              ? 'Site copy & showroom settings saved to Neon PostgreSQL.'
              : 'Site copy & showroom details saved.'
          );
        } else {
          const err = (await res.json().catch(() => ({}))) as { error?: string };
          notify(err.error ?? 'Failed to save site content.');
        }
      } catch {
        notify('Network error while saving site content.');
      }
    },
    [notify, storageMode]
  );

  const resetSiteContent = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'reset' }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        siteContent?: AdminSiteContent;
      };
      if (res.ok && data.siteContent) {
        setState((prev) => ({ ...prev, siteContent: data.siteContent! }));
        notify('Site text restored to defaults.');
        return;
      }
    } catch {
      // ignore
    }
    setState((prev) => ({ ...prev, siteContent: buildInitialSiteContent() }));
    notify('Site text restored to defaults.');
  }, [notify]);

  const addMediaAsset = useCallback(
    async (
      asset: Omit<AdminMediaAsset, 'id'>
    ): Promise<AdminMediaAsset | null> => {
      try {
        const res = await fetch('/api/admin/media', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            assetKey: asset.key,
            category: asset.category,
            label: asset.label,
            url: asset.url,
            publicId: asset.publicId ?? null,
            altText: asset.alt,
            sortOrder: asset.sortOrder ?? 0,
          }),
        });
        const data = (await res.json().catch(() => ({}))) as {
          asset?: AdminMediaAsset;
          error?: string;
        };
        if (res.ok && data.asset) {
          setState((prev) => ({
            ...prev,
            mediaAssets: [data.asset!, ...prev.mediaAssets],
          }));
          notify(`Saved "${data.asset.label}" to media library.`);
          return data.asset;
        }
        notify(data.error ?? 'Unable to save media asset.');
      } catch {
        notify('Network error while adding media asset.');
      }
      return null;
    },
    [notify]
  );

  const updateMediaAsset = useCallback(
    async (
      id: string,
      patch: Partial<
        Pick<AdminMediaAsset, 'url' | 'publicId' | 'alt' | 'label' | 'category'>
      >,
      propagateUrl = true
    ) => {
      try {
        const res = await fetch(`/api/admin/media/${encodeURIComponent(id)}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            url: patch.url,
            publicId: patch.publicId,
            altText: patch.alt,
            label: patch.label,
            category: patch.category,
            propagateUrl,
          }),
        });
        const data = (await res.json().catch(() => ({}))) as {
          asset?: AdminMediaAsset;
          error?: string;
        };
        if (res.ok && data.asset) {
          const updatedAsset = data.asset;
          setState((prev) => {
            const old = prev.mediaAssets.find((item) => item.id === id);
            const oldUrl = old?.url;
            return {
              ...prev,
              mediaAssets: prev.mediaAssets.map((item) =>
                item.id === id ? updatedAsset : item
              ),
              slides:
                propagateUrl && oldUrl && updatedAsset.url !== oldUrl
                  ? prev.slides.map((slide) =>
                      slide.imageUrl === oldUrl
                        ? {
                            ...slide,
                            imageUrl: updatedAsset.url,
                            imageAlt: updatedAsset.alt,
                          }
                        : slide
                    )
                  : prev.slides,
              projects:
                propagateUrl && oldUrl && updatedAsset.url !== oldUrl
                  ? prev.projects.map((project) =>
                      project.imageUrl === oldUrl
                        ? {
                            ...project,
                            imageUrl: updatedAsset.url,
                            imageAlt: updatedAsset.alt,
                          }
                        : project
                    )
                  : prev.projects,
            };
          });
          notify('Media asset updated.');
        } else {
          notify(data.error ?? 'Failed to update media asset.');
        }
      } catch {
        notify('Network error while updating media asset.');
      }
    },
    [notify]
  );

  const deleteMediaAsset = useCallback(
    async (id: string) => {
      try {
        const res = await fetch(`/api/admin/media/${encodeURIComponent(id)}`, {
          method: 'DELETE',
        });
        if (res.ok) {
          setState((prev) => ({
            ...prev,
            mediaAssets: prev.mediaAssets.filter((item) => item.id !== id),
          }));
          notify('Media entry removed from library.');
        } else {
          notify('Unable to remove media entry.');
        }
      } catch {
        notify('Network error while removing media entry.');
      }
    },
    [notify]
  );

  const addProject = useCallback(
    async (project: Omit<ProjectItem, 'id'>) => {
      try {
        const res = await fetch('/api/admin/projects', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(project),
        });
        const data = (await res.json().catch(() => ({}))) as {
          project?: ProjectItem;
          error?: string;
        };
        if (res.ok && data.project) {
          setState((prev) => ({
            ...prev,
            projects: [data.project!, ...prev.projects],
          }));
          notify('Project saved to portfolio.');
        } else {
          notify(data.error ?? 'Unable to save project.');
        }
      } catch {
        notify('Network error while saving project.');
      }
    },
    [notify]
  );

  const updateProject = useCallback(
    async (id: string, patch: Partial<ProjectItem>) => {
      try {
        const res = await fetch(
          `/api/admin/projects/${encodeURIComponent(id)}`,
          {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(patch),
          }
        );
        const data = (await res.json().catch(() => ({}))) as {
          project?: ProjectItem;
          error?: string;
        };
        if (res.ok && data.project) {
          setState((prev) => ({
            ...prev,
            projects: prev.projects.map((p) => (p.id === id ? data.project! : p)),
          }));
          notify('Project details saved.');
        } else {
          notify(data.error ?? 'Unable to update project.');
        }
      } catch {
        notify('Network error while updating project.');
      }
    },
    [notify]
  );

  const deleteProject = useCallback(
    async (id: string) => {
      try {
        const res = await fetch(
          `/api/admin/projects/${encodeURIComponent(id)}`,
          { method: 'DELETE' }
        );
        if (res.ok) {
          setState((prev) => ({
            ...prev,
            projects: prev.projects.filter((p) => p.id !== id),
          }));
          notify('Project removed.');
        } else {
          notify('Unable to remove project.');
        }
      } catch {
        notify('Network error while removing project.');
      }
    },
    [notify]
  );

  const addTestimonial = useCallback(
    async (testimonial: Omit<TestimonialItem, 'id'>) => {
      try {
        const res = await fetch('/api/admin/testimonials', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(testimonial),
        });
        const data = (await res.json().catch(() => ({}))) as {
          testimonial?: TestimonialItem;
          error?: string;
        };
        if (res.ok && data.testimonial) {
          setState((prev) => ({
            ...prev,
            testimonials: [data.testimonial!, ...prev.testimonials],
          }));
          notify('Client review saved.');
        } else {
          notify(data.error ?? 'Unable to save review.');
        }
      } catch {
        notify('Network error while saving review.');
      }
    },
    [notify]
  );

  const updateTestimonial = useCallback(
    async (id: string, patch: Partial<TestimonialItem>) => {
      try {
        const res = await fetch(
          `/api/admin/testimonials/${encodeURIComponent(id)}`,
          {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(patch),
          }
        );
        const data = (await res.json().catch(() => ({}))) as {
          testimonial?: TestimonialItem;
          error?: string;
        };
        if (res.ok && data.testimonial) {
          setState((prev) => ({
            ...prev,
            testimonials: prev.testimonials.map((t) =>
              t.id === id ? data.testimonial! : t
            ),
          }));
          notify('Testimonial updated.');
        } else {
          notify(data.error ?? 'Unable to update testimonial.');
        }
      } catch {
        notify('Network error while updating testimonial.');
      }
    },
    [notify]
  );

  const deleteTestimonial = useCallback(
    async (id: string) => {
      try {
        const res = await fetch(
          `/api/admin/testimonials/${encodeURIComponent(id)}`,
          { method: 'DELETE' }
        );
        if (res.ok) {
          setState((prev) => ({
            ...prev,
            testimonials: prev.testimonials.filter((t) => t.id !== id),
          }));
          notify('Testimonial removed.');
        } else {
          notify('Unable to remove testimonial.');
        }
      } catch {
        notify('Network error while removing testimonial.');
      }
    },
    [notify]
  );

  const updateInquiryStatus = useCallback(
    async (id: string, status: InquiryStatus) => {
      setState((prev) => ({
        ...prev,
        inquiries: prev.inquiries.map((inq) =>
          inq.id === id ? { ...inq, status } : inq
        ),
      }));
      try {
        const res = await fetch(
          `/api/admin/inquiries/${encodeURIComponent(id)}`,
          {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status }),
          }
        );
        if (res.ok) {
          notify(`Inquiry status updated to ${status}.`);
        } else {
          notify('Unable to update inquiry status.');
        }
      } catch {
        notify('Network error while updating inquiry status.');
      }
    },
    [notify]
  );

  const resetAllToDefaults = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/workspace', { method: 'POST' });
      const data = (await res.json().catch(() => ({}))) as {
        workspace?: AdminWorkspaceState;
        error?: string;
      };
      if (res.ok && data.workspace) {
        setState(data.workspace);
        notify('Workspace restored to default Kudos dataset.');
        return;
      }
      notify(data.error ?? 'Only Administrators can reset the full workspace.');
    } catch {
      notify('Network error while resetting workspace.');
    }
  }, [notify]);

  const value = useMemo<AdminContextValue>(
    () => ({
      state,
      storageMode,
      cloudinaryConfigured,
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
      storageMode,
      cloudinaryConfigured,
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
