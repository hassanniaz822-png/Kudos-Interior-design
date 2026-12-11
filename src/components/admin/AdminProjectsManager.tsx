'use client';

import { useState, type FormEvent } from 'react';
import { Edit3, Plus, Star, Trash2, X } from 'lucide-react';
import { useAdmin } from '@/components/admin/AdminContext';
import { AdminImage } from '@/components/admin/AdminImage';
import type {
  ProjectCategory,
  ProjectItem,
  TestimonialItem,
} from '@/types/content';

type ManagerTab = 'projects' | 'testimonials';

const CATEGORIES: ProjectCategory[] = [
  'Kitchens',
  'Fitted Wardrobes',
  'Flooring',
];

export function AdminProjectsManager() {
  const {
    state,
    addProject,
    updateProject,
    deleteProject,
    addTestimonial,
    updateTestimonial,
    deleteTestimonial,
  } = useAdmin();

  const [tab, setTab] = useState<ManagerTab>('projects');
  const [categoryFilter, setCategoryFilter] = useState<'All' | ProjectCategory>(
    'All'
  );

  // Project editor state
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [projTitle, setProjTitle] = useState('');
  const [projCategory, setProjCategory] = useState<ProjectCategory>('Kitchens');
  const [projLocation, setProjLocation] = useState('');
  const [projYear, setProjYear] = useState('2026');
  const [projSummary, setProjSummary] = useState('');
  const [projImageUrl, setProjImageUrl] = useState('');

  // Testimonial editor state
  const [editingTestimonialId, setEditingTestimonialId] = useState<
    string | null
  >(null);
  const [showTestimonialForm, setShowTestimonialForm] = useState(false);
  const [revName, setRevName] = useState('');
  const [revLocation, setRevLocation] = useState('');
  const [revCategory, setRevCategory] = useState<ProjectCategory>('Kitchens');
  const [revProjectType, setRevProjectType] = useState('Quality Kitchens');
  const [revRating, setRevRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [revQuote, setRevQuote] = useState('');

  const filteredProjects = state.projects.filter(
    (p) => categoryFilter === 'All' || p.category === categoryFilter
  );

  const filteredTestimonials = state.testimonials.filter(
    (t) => categoryFilter === 'All' || t.category === categoryFilter
  );

  const resetProjectForm = () => {
    setEditingProjectId(null);
    setProjTitle('');
    setProjCategory('Kitchens');
    setProjLocation('');
    setProjYear('2026');
    setProjSummary('');
    setProjImageUrl(state.mediaAssets[0]?.url ?? '');
    setShowProjectForm(false);
  };

  const openNewProject = () => {
    setEditingProjectId(null);
    setProjTitle('');
    setProjCategory('Kitchens');
    setProjLocation('Harrow');
    setProjYear('2026');
    setProjSummary('');
    setProjImageUrl(state.mediaAssets[0]?.url ?? '');
    setShowProjectForm(true);
  };

  const openEditProject = (project: ProjectItem) => {
    setEditingProjectId(project.id);
    setProjTitle(project.title);
    setProjCategory(project.category);
    setProjLocation(project.location);
    setProjYear(project.year);
    setProjSummary(project.summary);
    setProjImageUrl(project.imageUrl);
    setShowProjectForm(true);
  };

  const handleProjectSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!projTitle.trim()) return;

    const imageAlt = `${projTitle.trim()} — Kudos Interior Designs`;
    if (editingProjectId) {
      updateProject(editingProjectId, {
        title: projTitle.trim(),
        category: projCategory,
        location: projLocation.trim() || 'London',
        year: projYear.trim() || '2026',
        summary: projSummary.trim(),
        imageUrl: projImageUrl.trim(),
        imageAlt,
      });
    } else {
      addProject({
        slug: projTitle
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-'),
        title: projTitle.trim(),
        category: projCategory,
        location: projLocation.trim() || 'Harrow',
        year: projYear.trim() || '2026',
        summary:
          projSummary.trim() ||
          'Bespoke installation designed by Kudos Interior Designs North Harrow.',
        description:
          projSummary.trim() ||
          'Bespoke installation designed by Kudos Interior Designs North Harrow.',
        scope: [projCategory, 'Custom Design & Installation'],
        materials: ['German Engineered Cabinetry'],
        imageUrl: projImageUrl.trim() || (state.mediaAssets[0]?.url ?? ''),
        imageAlt,
        gallery: [
          {
            url: projImageUrl.trim() || (state.mediaAssets[0]?.url ?? ''),
            alt: imageAlt,
          },
        ],
      });
    }
    resetProjectForm();
  };

  const resetTestimonialForm = () => {
    setEditingTestimonialId(null);
    setRevName('');
    setRevLocation('');
    setRevCategory('Kitchens');
    setRevProjectType('Quality Kitchens');
    setRevRating(5);
    setRevQuote('');
    setShowTestimonialForm(false);
  };

  const openNewTestimonial = () => {
    setEditingTestimonialId(null);
    setRevName('');
    setRevLocation('North Harrow');
    setRevCategory('Kitchens');
    setRevProjectType('Quality Kitchens');
    setRevRating(5);
    setRevQuote('');
    setShowTestimonialForm(true);
  };

  const openEditTestimonial = (item: TestimonialItem) => {
    setEditingTestimonialId(item.id);
    setRevName(item.clientName);
    setRevLocation(item.location);
    setRevCategory(item.category);
    setRevProjectType(item.projectType);
    setRevRating(item.rating);
    setRevQuote(item.quote);
    setShowTestimonialForm(true);
  };

  const handleTestimonialSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!revName.trim() || !revQuote.trim()) return;

    if (editingTestimonialId) {
      updateTestimonial(editingTestimonialId, {
        clientName: revName.trim(),
        location: revLocation.trim() || 'Harrow',
        category: revCategory,
        projectType: revProjectType.trim() || `Quality ${revCategory}`,
        rating: revRating,
        quote: revQuote.trim(),
      });
    } else {
      addTestimonial({
        clientName: revName.trim(),
        location: revLocation.trim() || 'Harrow',
        category: revCategory,
        projectType: revProjectType.trim() || `Quality ${revCategory}`,
        rating: revRating,
        quote: revQuote.trim(),
      });
    }
    resetTestimonialForm();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#DAA14C] font-bold mb-1">
            Portfolio &amp; Social Proof
          </p>
          <h1 className="text-2xl font-bold text-[#202020] tracking-tight">
            Projects &amp; Testimonials Manager
          </h1>
          <p className="text-sm text-[#535353] mt-1">
            Manage completed portfolio installations and verified client reviews.
          </p>
        </div>

        <button
          type="button"
          onClick={tab === 'projects' ? openNewProject : openNewTestimonial}
          className="inline-flex items-center justify-center gap-1.5 bg-[#DAA14C] hover:bg-[#E7B161] text-white px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.08em] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>{tab === 'projects' ? 'Add Project' : 'Add Testimonial'}</span>
        </button>
      </div>

      {/* Mode Switcher & Category Filter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-[#E8E8E8] p-3">
        <div className="inline-flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              setTab('projects');
              setShowTestimonialForm(false);
            }}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
              tab === 'projects'
                ? 'bg-[#23262D] text-[#DAA14C]'
                : 'text-[#535353] hover:text-[#202020]'
            }`}
          >
            Projects ({state.projects.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('testimonials');
              setShowProjectForm(false);
            }}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer ${
              tab === 'testimonials'
                ? 'bg-[#23262D] text-[#DAA14C]'
                : 'text-[#535353] hover:text-[#202020]'
            }`}
          >
            Testimonials ({state.testimonials.length})
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(['All', ...CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-[#DAA14C] text-white'
                  : 'bg-[#F8F8F8] text-[#535353] hover:text-[#202020]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* PROJECTS TAB */}
      {tab === 'projects' && (
        <div className="space-y-6">
          {showProjectForm && (
            <form
              onSubmit={handleProjectSubmit}
              className="bg-white border border-[#E8E8E8] p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
            >
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center justify-between border-b border-[#F0F0F0] pb-3">
                  <h2 className="text-base font-bold text-[#202020]">
                    {editingProjectId ? 'Edit Project' : 'New Project'}
                  </h2>
                  <button
                    type="button"
                    onClick={resetProjectForm}
                    aria-label="Close form"
                    className="text-[#535353] hover:text-[#202020] cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                      Project Title
                    </label>
                    <input
                      type="text"
                      required
                      value={projTitle}
                      onChange={(e) => setProjTitle(e.target.value)}
                      placeholder="e.g. Handleless German Kitchen in Pinner"
                      className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                      Category
                    </label>
                    <select
                      value={projCategory}
                      onChange={(e) =>
                        setProjCategory(e.target.value as ProjectCategory)
                      }
                      className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm bg-white text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                        Location
                      </label>
                      <input
                        type="text"
                        value={projLocation}
                        onChange={(e) => setProjLocation(e.target.value)}
                        className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                        Year
                      </label>
                      <input
                        type="text"
                        value={projYear}
                        onChange={(e) => setProjYear(e.target.value)}
                        className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm tabular-nums text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                    Image URL
                  </label>
                  <input
                    type="url"
                    value={projImageUrl}
                    onChange={(e) => setProjImageUrl(e.target.value)}
                    className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm font-mono text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                    Summary
                  </label>
                  <textarea
                    rows={3}
                    value={projSummary}
                    onChange={(e) => setProjSummary(e.target.value)}
                    className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="submit"
                    className="bg-[#DAA14C] hover:bg-[#E7B161] text-white px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.08em] cursor-pointer"
                  >
                    {editingProjectId ? 'Save Project' : 'Create Project'}
                  </button>
                  <button
                    type="button"
                    onClick={resetProjectForm}
                    className="border border-[#E8E8E8] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#535353] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>

              <div className="lg:col-span-4 space-y-2">
                <p className="text-xs uppercase tracking-[0.08em] font-semibold text-[#535353]">
                  Image Preview
                </p>
                <div className="aspect-[16/10] bg-[#23262D] border border-[#E8E8E8] overflow-hidden">
                  <AdminImage src={projImageUrl} alt={projTitle || 'Preview'} />
                </div>
              </div>
            </form>
          )}

          {filteredProjects.length === 0 ? (
            <div className="bg-white border border-[#E8E8E8] p-10 text-center space-y-3">
              <p className="text-sm font-semibold text-[#202020]">
                No projects match this category.
              </p>
              <button
                type="button"
                onClick={() => setCategoryFilter('All')}
                className="text-xs font-bold uppercase tracking-[0.08em] text-[#DAA14C] cursor-pointer"
              >
                Show All Projects
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="bg-white border border-[#E8E8E8] flex flex-col overflow-hidden"
                >
                  <div className="aspect-[16/10] bg-[#23262D] border-b border-[#E8E8E8] overflow-hidden">
                    <AdminImage
                      src={project.imageUrl}
                      alt={project.imageAlt}
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.1em] text-[#DAA14C] font-bold">
                        {project.category} · {project.location} ·{' '}
                        <span className="tabular-nums">{project.year}</span>
                      </p>
                      <h3 className="text-base font-bold text-[#202020] mt-1 line-clamp-2">
                        {project.title}
                      </h3>
                      <p className="text-xs text-[#535353] mt-2 line-clamp-3 leading-relaxed">
                        {project.summary}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 pt-3 border-t border-[#F0F0F0]">
                      <button
                        type="button"
                        onClick={() => openEditProject(project)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 border border-[#E8E8E8] py-2 text-xs font-bold uppercase tracking-[0.08em] text-[#202020] hover:border-[#DAA14C] hover:text-[#DAA14C] transition-colors cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteProject(project.id)}
                        aria-label={`Delete ${project.title}`}
                        className="inline-flex items-center justify-center w-9 h-9 border border-[#E8E8E8] text-[#DC2626] hover:border-[#DC2626] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TESTIMONIALS TAB */}
      {tab === 'testimonials' && (
        <div className="space-y-6">
          {showTestimonialForm && (
            <form
              onSubmit={handleTestimonialSubmit}
              className="bg-white border border-[#E8E8E8] p-6 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-[#F0F0F0] pb-3">
                <h2 className="text-base font-bold text-[#202020]">
                  {editingTestimonialId
                    ? 'Edit Client Testimonial'
                    : 'Add Client Testimonial'}
                </h2>
                <button
                  type="button"
                  onClick={resetTestimonialForm}
                  aria-label="Close form"
                  className="text-[#535353] hover:text-[#202020] cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                    Client Name
                  </label>
                  <input
                    type="text"
                    required
                    value={revName}
                    onChange={(e) => setRevName(e.target.value)}
                    placeholder="e.g. Rajesh Patel"
                    className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                    Location
                  </label>
                  <input
                    type="text"
                    value={revLocation}
                    onChange={(e) => setRevLocation(e.target.value)}
                    placeholder="e.g. Pinner / Harrow"
                    className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                    Category
                  </label>
                  <select
                    value={revCategory}
                    onChange={(e) =>
                      setRevCategory(e.target.value as ProjectCategory)
                    }
                    className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm bg-white text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                    Star Rating
                  </label>
                  <select
                    value={revRating}
                    onChange={(e) =>
                      setRevRating(Number(e.target.value) as 1 | 2 | 3 | 4 | 5)
                    }
                    className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm bg-white tabular-nums text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                  >
                    {[5, 4, 3, 2, 1].map((r) => (
                      <option key={r} value={r}>
                        {r} Stars
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                  Project Type Subtitle
                </label>
                <input
                  type="text"
                  value={revProjectType}
                  onChange={(e) => setRevProjectType(e.target.value)}
                  className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-[0.08em] font-semibold text-[#535353] mb-1.5">
                  Client Quote
                </label>
                <textarea
                  rows={4}
                  required
                  value={revQuote}
                  onChange={(e) => setRevQuote(e.target.value)}
                  className="w-full border border-[#E8E8E8] px-3.5 py-2.5 text-sm text-[#202020] focus:border-[#DAA14C] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  className="bg-[#DAA14C] hover:bg-[#E7B161] text-white px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.08em] cursor-pointer"
                >
                  {editingTestimonialId ? 'Save Review' : 'Add Review'}
                </button>
                <button
                  type="button"
                  onClick={resetTestimonialForm}
                  className="border border-[#E8E8E8] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-[#535353] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {filteredTestimonials.length === 0 ? (
            <div className="bg-white border border-[#E8E8E8] p-10 text-center space-y-3">
              <p className="text-sm font-semibold text-[#202020]">
                No testimonials match this category.
              </p>
              <button
                type="button"
                onClick={() => setCategoryFilter('All')}
                className="text-xs font-bold uppercase tracking-[0.08em] text-[#DAA14C] cursor-pointer"
              >
                Show All Testimonials
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredTestimonials.map((item) => (
                <article
                  key={item.id}
                  className="bg-white border border-[#E8E8E8] p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.1em] text-[#DAA14C] font-bold">
                          {item.projectType} · {item.location}
                        </p>
                        <h3 className="text-base font-bold text-[#202020] mt-0.5">
                          {item.clientName}
                        </h3>
                      </div>

                      <div
                        className="flex items-center gap-0.5 shrink-0"
                        aria-label={`${item.rating} out of 5 stars`}
                      >
                        {Array.from({ length: item.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="w-3.5 h-3.5 fill-[#DAA14C] text-[#DAA14C]"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-sm text-[#535353] leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-3 border-t border-[#F0F0F0]">
                    <button
                      type="button"
                      onClick={() => openEditTestimonial(item)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 border border-[#E8E8E8] py-2 text-xs font-bold uppercase tracking-[0.08em] text-[#202020] hover:border-[#DAA14C] hover:text-[#DAA14C] transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteTestimonial(item.id)}
                      aria-label={`Delete review by ${item.clientName}`}
                      className="inline-flex items-center justify-center w-9 h-9 border border-[#E8E8E8] text-[#DC2626] hover:border-[#DC2626] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
