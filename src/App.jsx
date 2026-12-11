import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  ArrowUpRight,
  Sun,
  Moon,
  X,
  Copy,
  Check,
  Menu,
  Image as ImageIcon,
  ZoomIn,
} from 'lucide-react';

/**
 * Project Data
 * To add pictures to any project:
 * 1. Create a folder in VS Code: public/projects/<project-id>/
 * 2. Drop your images inside named:
 *    - cover.png (or .jpg / .webp) -> Main card & top banner image
 *    - 1.png, 2.png, 3.png, 4.png  -> Gallery pictures inside the project page
 * Any image you add will appear automatically (supports .png, .jpg, .jpeg, .webp).
 */
const PROJECTS = [
  {
    id: 'ocean-constructions',
    number: '01',
    title: 'Ocean Constructions Pvt Ltd',
    tags: ['Brand & Identity'],
    coverImage: '/projects/ocean-constructions/cover',
    gallery: [
      '/projects/ocean-constructions/1',
      '/projects/ocean-constructions/2',
      '/projects/ocean-constructions/3',
      '/projects/ocean-constructions/4',
    ],
    summary:
      'Co-founded corporate brand identity featuring a metallic geometric logo system, color and typography guidelines, and responsive web presence.',
    role: 'Creative Brand Designer (Freelance)',
    timeline: 'Jun 2026 – Present',
    tools: ['Affinity Designer', 'Figma', 'React & Tailwind CSS'],
    deliverables: ['Monogram Logo System', 'Brand Guidelines', 'Responsive Web UI'],
    brief:
      'Ocean Constructions needed a distinguished corporate identity capable of representing structural precision and architectural reliability across both physical site signage and digital client proposals.',
    direction:
      'Crafted an interlocking geometric "OC" monogram with brushed-metal and monochrome lockups. Paired the mark with a disciplined architectural grid, slate-and-warm-stone palette, and a fast, responsive web presence to showcase completed projects.',
    impact:
      'Delivered a unified brand system ready for print stationery, site boards, and web—giving the firm an authoritative, institutional presence from day one.',
  },
  {
    id: 'inmobi-campus',
    number: '02',
    title: 'Workplace Campaigns & Spatial Print',
    tags: ['Print & Campaigns'],
    coverImage: '/projects/inmobi-campus/cover',
    gallery: [
      '/projects/inmobi-campus/1',
      '/projects/inmobi-campus/2',
      '/projects/inmobi-campus/3',
      '/projects/inmobi-campus/4',
    ],
    summary:
      'On-site visual communication suite including sustainability awareness posters, annual recognition wall, laser-engraved dark walnut signage with white ink fill, and an A3 newspaper-style commemorative tribute layout.',
    role: 'On-Site Designer (Orion FMS at InMobi)',
    timeline: 'Apr 2026 – Present',
    tools: ['CorelDRAW', 'Affinity Designer', 'Canva', 'AutoCAD Web'],
    deliverables: [
      'Sustainability Posters',
      'Recognition Wall',
      'Laser-Engraved Walnut Signage',
      'A3 Commemorative Print',
    ],
    brief:
      'Designed high-visibility internal communication campaigns and permanent environmental graphics for a dynamic tech campus in Bengaluru, balancing brand consistency with physical production constraints.',
    direction:
      'Developed modular grid templates for sustainability awareness posters, curated typographic hierarchy for the annual recognition wall, designed an A3 newspaper-style commemorative tribute layout, and prepared vector-precise files for laser-engraved dark walnut signage with white ink fill.',
    impact:
      'Elevated everyday campus touchpoints with cohesive, print-accurate execution—bridging digital layout craft with real-world vendor and material production.',
  },
  {
    id: 'vision-forge',
    number: '03',
    title: 'Vision Forge — AI Creative Studio',
    tags: ['UI Design'],
    coverImage: '/projects/vision-forge/cover',
    gallery: [
      '/projects/vision-forge/1',
      '/projects/vision-forge/2',
      '/projects/vision-forge/3',
      '/projects/vision-forge/4',
    ],
    summary:
      'End-to-end dark-mode SaaS interface design for an AI image editing platform featuring a minimal workspace, tool rail, and interactive before/after preview layout.',
    role: 'UI Designer & Frontend Builder',
    timeline: '2025 · Web Application',
    tools: ['Figma', 'React', 'Tailwind CSS'],
    deliverables: ['Dark-Mode UI System', 'Workspace & Tool Rail', 'Before/After Preview'],
    brief:
      'Creative AI tools frequently suffer from cluttered parameter panels that intimidate users. Vision Forge aimed to deliver a focused, studio-grade dark workspace where the canvas remains the hero.',
    direction:
      'Designed a low-glare charcoal surface hierarchy with crisp 1px borders, a compact tool rail, and clear before/after comparison states. Translated the Figma tokens directly into reusable React components.',
    impact:
      'Resulted in a cohesive, developer-ready interface system that demonstrates end-to-end fluency from visual design tokens to live browser implementation.',
  },
  {
    id: 'creatives',
    number: '04',
    title: 'Creatives — Personal Art & Visual Explorations',
    tags: ['Creatives', 'Brand & Identity'],
    coverImage: '/projects/creatives/cover',
    gallery: [
      '/projects/creatives/1',
      '/projects/creatives/2',
      '/projects/creatives/3',
      '/projects/creatives/4',
      '/projects/creatives/5',
      '/projects/creatives/6',
      '/projects/creatives/7',
      '/projects/creatives/8',
    ],
    summary:
      'Curated archive of personal graphic artworks, typographic posters, digital illustrations, and experimental visual studies.',
    role: 'Visual Artist & Graphic Designer',
    timeline: 'Ongoing · Personal Archive',
    tools: ['Adobe Photoshop', 'Affinity Designer', 'Affinity Photo', 'CorelDRAW'],
    deliverables: ['Editorial Posters', 'Digital Artworks', 'Typography Studies'],
    brief:
      'Beyond client and workplace deliverables, personal creative exploration serves as a sandbox for testing bold typography, color moods, composition, and visual storytelling.',
    direction:
      'Experimented with Swiss-inspired grid layouts, tactile textures, expressive serif-and-sans pairings, and photo-manipulation studies—translating everyday observations into self-contained visual pieces.',
    impact:
      'Acts as an evolving visual laboratory that continuously informs brand identity systems, campaign key visuals, and UI art direction.',
  },
];

const FILTERS = ['All', 'Brand & Identity', 'UI Design', 'Print & Campaigns', 'Creatives'];

const CAPABILITIES = [
  {
    number: '01',
    title: 'Brand & Visual Identity',
    description:
      'Cohesive logo systems, typographic hierarchy, color architecture, campaign key visuals, and brand guidelines that translate cleanly across digital and physical media.',
  },
  {
    number: '02',
    title: 'UI & Digital Product Design',
    description:
      'High-craft web and mobile interfaces, e-commerce merchandising systems, responsive grids, and scalable component libraries built for clarity and conversion.',
  },
  {
    number: '03',
    title: 'Print & Spatial Production',
    description:
      'Production-ready workplace campaigns, editorial layouts, recognition walls, packaging mockups, and laser-engraved signage with exact vendor specifications.',
  },
];

const DESIGN_TOOLKIT = [
  'Figma',
  'Affinity Designer',
  'Affinity Photo',
  'CorelDRAW',
  'Canva',
  'AutoCAD Web',
  'Adobe Photoshop',
];

const CODE_TOOLKIT = ['React', 'Tailwind CSS', 'HTML5 / CSS3'];

const EXPERIENCE = [
  {
    role: 'Designer',
    org: 'Orion Facility Management Services (On-site at InMobi, Bengaluru)',
    period: 'Apr 2026 – Present',
    year: '2026',
    type: 'Experience',
  },
  {
    role: 'Creative Brand Designer (Freelance)',
    org: 'Ocean Constructions Pvt Ltd',
    period: 'Jun 2026 – Present',
    year: '2026',
    type: 'Experience',
  },
  {
    role: 'Operations Executive',
    org: 'Aegis / Startek',
    period: 'Nov 2025 – Mar 2026',
    year: '2025',
    type: 'Experience',
  },
  {
    role: 'B.Tech in Computer Science & Engineering',
    org: 'ITER, SOA University, Bhubaneswar',
    period: '2020 – 2024',
    year: '2024',
    type: 'Education',
  },
];

const IMAGE_EXTENSIONS = ['.webp', '.png', '.jpg', '.jpeg', '.WEBP', '.PNG', '.JPG', '.JPEG'];

/**
 * SmartImage
 * Eagerly probes lowercase & uppercase image extensions for a given base path
 * so user-uploaded assets load immediately without requiring code edits.
 */
function SmartImage({ basePath, alt, className = '', onLoaded, onAllFailed }) {
  const [extIndex, setExtIndex] = useState(0);
  const [failedAll, setFailedAll] = useState(false);

  useEffect(() => {
    setExtIndex(0);
    setFailedAll(false);
  }, [basePath]);

  if (!basePath || failedAll) {
    return null;
  }

  const currentSrc = `${basePath}${IMAGE_EXTENSIONS[extIndex]}`;

  const handleError = () => {
    if (extIndex < IMAGE_EXTENSIONS.length - 1) {
      setExtIndex((prev) => prev + 1);
    } else {
      setFailedAll(true);
      if (onAllFailed) onAllFailed();
    }
  };

  return (
    <img
      src={currentSrc}
      alt={alt}
      onLoad={(e) => {
        if (e.currentTarget.naturalWidth > 0) {
          if (onLoaded) onLoaded(currentSrc);
        } else {
          handleError();
        }
      }}
      onError={handleError}
      className={className}
    />
  );
}

/**
 * ProjectPreview
 * Displays cover.* (or falls back to 1.*) from /public/projects/<id>/ in the Work section,
 * and uses the bespoke mockup preview only when no image file is found.
 */
function ProjectPreview({ project, isDark, expanded = false }) {
  const candidates = [project.coverImage, ...(project.gallery || []).slice(0, 1)].filter(Boolean);
  const [candidateIdx, setCandidateIdx] = useState(0);
  const [coverLoaded, setCoverLoaded] = useState(false);
  const [allMissing, setAllMissing] = useState(false);

  useEffect(() => {
    setCandidateIdx(0);
    setCoverLoaded(false);
    setAllMissing(false);
  }, [project.id]);

  const heightClass = expanded ? 'h-72 sm:h-96' : 'h-64 sm:h-72';
  const activeBasePath = candidates[candidateIdx];

  const handleCandidateFailed = () => {
    if (candidateIdx < candidates.length - 1) {
      setCandidateIdx((prev) => prev + 1);
    } else {
      setAllMissing(true);
    }
  };

  if (!allMissing && activeBasePath) {
    return (
      <div className={`relative w-full ${heightClass} overflow-hidden`}>
        <SmartImage
          key={activeBasePath}
          basePath={activeBasePath}
          alt={`${project.title} preview`}
          onLoaded={() => setCoverLoaded(true)}
          onAllFailed={handleCandidateFailed}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
            coverLoaded ? 'opacity-100' : 'opacity-0 absolute inset-0 pointer-events-none'
          }`}
        />
        {!coverLoaded && <FallbackMockup projectId={project.id} isDark={isDark} expanded={expanded} />}
      </div>
    );
  }

  return <FallbackMockup projectId={project.id} isDark={isDark} expanded={expanded} />;
}

/**
 * FallbackMockup
 * Bespoke vector & editorial compositions shown when no custom cover file is present yet.
 */
function FallbackMockup({ projectId, isDark, expanded = false }) {
  const heightClass = expanded ? 'h-72 sm:h-96' : 'h-64 sm:h-72';

  switch (projectId) {
    case 'ocean-constructions':
      return (
        <div
          className={`relative w-full ${heightClass} overflow-hidden flex items-center justify-center p-6 transition-colors duration-300 ${
            isDark ? 'bg-[#13161A]' : 'bg-[#EAECEF]'
          }`}
        >
          <div className="relative w-full max-w-md flex items-center justify-between gap-6">
            <div
              className={`w-32 h-32 sm:w-36 sm:h-36 rounded-2xl border flex items-center justify-center relative overflow-hidden transition-transform duration-500 group-hover:scale-[1.03] ${
                isDark
                  ? 'bg-gradient-to-br from-[#232830] via-[#171A20] to-[#0E1014] border-[#323842]'
                  : 'bg-gradient-to-br from-[#262B33] via-[#1A1E24] to-[#111317] border-[#303640]'
              }`}
            >
              <svg viewBox="0 0 100 100" className="w-20 h-20">
                <defs>
                  <linearGradient id="metalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F5F7FA" />
                    <stop offset="50%" stopColor="#9AA4B2" />
                    <stop offset="100%" stopColor="#E2E8F0" />
                  </linearGradient>
                </defs>
                <circle
                  cx="42"
                  cy="50"
                  r="24"
                  fill="none"
                  stroke="url(#metalGrad)"
                  strokeWidth="4.5"
                />
                <path
                  d="M 76 32 A 24 24 0 1 0 76 68"
                  fill="none"
                  stroke="url(#metalGrad)"
                  strokeWidth="4.5"
                  strokeLinecap="square"
                />
              </svg>
            </div>

            <div className="flex-1 space-y-3">
              <div className="text-[10px] uppercase tracking-[0.22em] opacity-60">
                Identity System · 01
              </div>
              <div className="text-lg sm:text-xl font-semibold tracking-tight leading-tight">
                OCEAN CONSTRUCTIONS
              </div>
              <div className="flex items-center gap-2 pt-1">
                <span className="w-5 h-5 rounded-full bg-[#1A1E24] border border-white/20" />
                <span className="w-5 h-5 rounded-full bg-[#64748B] border border-white/20" />
                <span className="w-5 h-5 rounded-full bg-[#CBD5E1] border border-black/10" />
                <span className="w-5 h-5 rounded-full bg-[#F8FAFC] border border-black/10" />
              </div>
              <div className="text-[10px] opacity-50 tracking-wider uppercase">
                Monogram · Type · Web UI
              </div>
            </div>
          </div>
        </div>
      );

    case 'inmobi-campus':
      return (
        <div
          className={`relative w-full ${heightClass} overflow-hidden flex items-center justify-center p-6 transition-colors duration-300 ${
            isDark ? 'bg-[#181512]' : 'bg-[#EFEAE2]'
          }`}
        >
          <div className="flex items-end justify-center gap-4 w-full max-w-md transition-transform duration-500 group-hover:scale-[1.02]">
            <div
              className={`w-28 sm:w-32 h-40 sm:h-44 rounded-md border p-3.5 flex flex-col justify-between shadow-sm ${
                isDark
                  ? 'bg-[#1E1C19] border-[#332F2A] text-[#F4F3EF]'
                  : 'bg-[#FAF8F4] border-[#DCD5C9] text-[#171614]'
              }`}
            >
              <div className="text-[8px] uppercase tracking-[0.2em] opacity-60">Campaign</div>
              <div className="font-serif-editorial text-lg leading-tight">
                Mindful <span className="italic">Spaces.</span>
              </div>
              <div className="w-full h-1 bg-[#B86B43] rounded-full" />
            </div>

            <div className="w-36 sm:w-44 h-48 sm:h-52 rounded-md border border-[#5A4231] bg-gradient-to-b from-[#463122] to-[#2F1F15] p-4 flex flex-col justify-between text-[#E8D5C0] shadow-md">
              <div className="flex items-center justify-between text-[8px] uppercase tracking-[0.2em] opacity-75">
                <span>Walnut</span>
                <span>02</span>
              </div>
              <div className="space-y-1">
                <div className="text-[9px] uppercase tracking-[0.25em] opacity-70">
                  Annual Awards
                </div>
                <div className="font-serif-editorial text-xl sm:text-2xl leading-none text-[#F3E5D4]">
                  Wall of Excellence
                </div>
              </div>
              <div className="border-t border-[#E8D5C0]/20 pt-2 text-[8px] tracking-widest uppercase opacity-65">
                Laser Engraved · Spatial
              </div>
            </div>
          </div>
        </div>
      );

    case 'creatives':
      return (
        <div
          className={`relative w-full ${heightClass} overflow-hidden flex items-center justify-center p-6 transition-colors duration-300 ${
            isDark ? 'bg-[#151417]' : 'bg-[#EFECE6]'
          }`}
        >
          <div className="grid grid-cols-3 gap-3 w-full max-w-md transition-transform duration-500 group-hover:scale-[1.02]">
            <div
              className={`h-40 sm:h-44 rounded-lg border p-3 flex flex-col justify-between ${
                isDark
                  ? 'bg-[#1C1B20] border-[#2D2B33] text-[#F4F3EF]'
                  : 'bg-[#FAF9F5] border-[#DDD8CC] text-[#141414]'
              }`}
            >
              <span className="text-[8px] font-mono uppercase opacity-50">01 · Poster</span>
              <div className="font-serif-editorial text-2xl leading-none">
                Form <span className="italic">&amp;</span> Type
              </div>
              <div className="h-1.5 w-8 rounded-full bg-[#D97757]" />
            </div>

            <div className="h-40 sm:h-44 rounded-lg border border-[#2C2C32] bg-gradient-to-br from-[#1D1E24] to-[#111216] text-[#F4F3EF] p-3 flex flex-col justify-between">
              <span className="text-[8px] font-mono uppercase opacity-50">02 · Study</span>
              <div className="w-12 h-12 mx-auto rounded-full border border-white/30 flex items-center justify-center">
                <div className="w-5 h-5 rounded-full bg-[#F4F3EF]" />
              </div>
              <span className="text-[8px] uppercase tracking-widest opacity-60">Visual Lab</span>
            </div>

            <div
              className={`h-40 sm:h-44 rounded-lg border p-3 flex flex-col justify-between ${
                isDark
                  ? 'bg-[#1B1D1A] border-[#2C302A] text-[#E6EAE3]'
                  : 'bg-[#E3E7DF] border-[#CBD2C4] text-[#1A2118]'
              }`}
            >
              <span className="text-[8px] font-mono uppercase opacity-50">03 · Art</span>
              <div className="font-serif-editorial italic text-xl leading-tight">
                Chromatic Balance
              </div>
              <span className="text-[8px] uppercase tracking-widest opacity-60">Archive</span>
            </div>
          </div>
        </div>
      );

    case 'vision-forge':
    default:
      return (
        <div
          className={`relative w-full ${heightClass} overflow-hidden flex items-center justify-center p-6 transition-colors duration-300 ${
            isDark ? 'bg-[#0F1014]' : 'bg-[#18191E]'
          }`}
        >
          <div className="w-full max-w-md rounded-xl border border-[#2B2D36] bg-[#121318] text-[#F4F3EF] p-4 shadow-lg transition-transform duration-500 group-hover:scale-[1.02]">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#23252E]">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#3A3D4A]" />
                <span className="w-2 h-2 rounded-full bg-[#3A3D4A]" />
                <span className="w-2 h-2 rounded-full bg-[#3A3D4A]" />
              </div>
              <span className="text-[9px] uppercase tracking-[0.2em] text-[#8A8E9E]">
                Vision Forge · Studio
              </span>
              <span className="text-[9px] px-2 py-0.5 rounded bg-[#22242E] text-[#C8CCD8]">
                v2.4
              </span>
            </div>
            <div className="grid grid-cols-12 gap-3 h-32 sm:h-36">
              <div className="col-span-3 rounded-lg bg-[#181A21] border border-[#252730] p-2 space-y-2">
                <div className="h-2 w-10 rounded bg-[#2D303C]" />
                <div className="h-2 w-full rounded bg-[#23252F]" />
                <div className="h-2 w-4/5 rounded bg-[#23252F]" />
                <div className="h-2 w-3/5 rounded bg-[#23252F]" />
              </div>
              <div className="col-span-9 rounded-lg bg-gradient-to-br from-[#1D202B] to-[#14161D] border border-[#2B2E3B] p-3 flex flex-col justify-between">
                <div className="flex justify-between items-center">
                  <span className="text-[9px] uppercase tracking-widest text-[#9499AB]">
                    Canvas · 1:1
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
                </div>
                <div className="rounded-md bg-[#0E1015] border border-[#262934] px-2.5 py-1.5 flex items-center justify-between text-[9px] text-[#9EA3B5]">
                  <span>Enhance studio lighting, crisp edges...</span>
                  <span className="px-1.5 py-0.5 rounded bg-[#F4F3EF] text-[#121212] font-semibold">
                    Run
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
  }
}

/**
 * ProjectGallery
 * Renders any pictures placed in /public/projects/<project.id>/1..8
 * with click-to-zoom lightbox support.
 */
function ProjectGallery({ project, theme, onZoomImage }) {
  const [loadedMap, setLoadedMap] = useState({});
  const [failedMap, setFailedMap] = useState({});

  useEffect(() => {
    setLoadedMap({});
    setFailedMap({});
  }, [project.id]);

  const orderedLoaded = (project.gallery || [])
    .map((basePath) => ({ basePath, url: loadedMap[basePath] }))
    .filter((item) => Boolean(item.url));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xs uppercase tracking-[0.18em] font-semibold">
          Project Gallery &amp; Visuals
        </h3>
        {orderedLoaded.length > 0 && (
          <span className={`text-xs ${theme.muted}`}>Click any image to enlarge</span>
        )}
      </div>

      {/* Eager background image probers (not display:none so browsers always load them) */}
      <div aria-hidden="true" className="w-0 h-0 overflow-hidden opacity-0 pointer-events-none absolute">
        {(project.gallery || []).map((basePath, idx) => {
          if (failedMap[basePath] || loadedMap[basePath]) return null;
          return (
            <SmartImage
              key={basePath}
              basePath={basePath}
              alt={`${project.title} probe ${idx + 1}`}
              onLoaded={(src) =>
                setLoadedMap((prev) => ({ ...prev, [basePath]: src }))
              }
              onAllFailed={() =>
                setFailedMap((prev) => ({ ...prev, [basePath]: true }))
              }
            />
          );
        })}
      </div>

      {/* Visible Gallery Grid */}
      {orderedLoaded.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {orderedLoaded.map(({ basePath, url }, idx) => (
            <div
              key={basePath}
              onClick={() => onZoomImage(url)}
              className={`group relative overflow-hidden rounded-xl border cursor-zoom-in ${theme.border} ${theme.surfaceSubtle}`}
            >
              <img
                src={url}
                alt={`${project.title} visual ${idx + 1}`}
                className="w-full h-64 sm:h-72 object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute bottom-3 right-3 p-2 rounded-full bg-black/65 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Helpful slot note shown when no gallery images have been dropped into /public/projects/ yet */}
      {orderedLoaded.length === 0 && (
        <div
          className={`rounded-xl border border-dashed p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-4 ${theme.border} ${theme.surfaceSubtle}`}
        >
          <div className={`p-3 rounded-full border ${theme.border} ${theme.surface}`}>
            <ImageIcon className={`w-5 h-5 ${theme.muted}`} />
          </div>
          <div className="space-y-1">
            <div className="text-sm font-medium">Project Gallery Ready for Your Visuals</div>
            <p className={`text-xs leading-relaxed ${theme.muted}`}>
              Drop your images into{' '}
              <code className="font-mono">/public/projects/{project.id}/</code> named{' '}
              <code className="font-mono">1.png</code>, <code className="font-mono">2.png</code>,{' '}
              <code className="font-mono">3.png</code>, or <code className="font-mono">4.png</code>{' '}
              (supports PNG, JPG, and WebP) to display them automatically here.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * useInView Hook
 * Triggers smooth scroll-reveal animations once an element enters the viewport.
 */
function useInView(options = { threshold: 0.06 }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(node);
      }
    }, options);

    observer.observe(node);
    return () => observer.disconnect();
  }, [options.threshold]);

  return [ref, isVisible];
}

/**
 * Reveal Wrapper
 * Staggered cubic-bezier entrance animation for sections, headings, and rows.
 */
function Reveal({ children, delay = 0, className = '', y = 24 }) {
  const [ref, isVisible] = useInView({ threshold: 0.06 });

  return (
    <div
      ref={ref}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translate3d(0, 0, 0)' : `translate3d(0, ${y}px, 0)`,
        transition: `opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
      }}
      className={className}
    >
      {children}
    </div>
  );
}

/**
 * FlipRoleCard Component
 * Tactile spiral-bound flip-board role badge (UI Designer / Brand Designer / Graphic Designer)
 * inspired by mechanical split-flap & notebook card transitions.
 */
const HERO_ROLES = ['UI Designer', 'Brand Designer', 'Graphic Designer', 'Visual Artist'];

function FlipRoleCard({ isDark, theme }) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="pt-2">
      <button
        type="button"
        onClick={() => setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length)}
        title="Click to flip role"
        className="group relative inline-block text-left focus:outline-none"
      >
        {/* Top Spiral Binding Rings */}
        <div
          aria-hidden="true"
          className="flex items-center justify-between px-4 -mb-2 relative z-10 pointer-events-none"
        >
          {Array.from({ length: 11 }).map((_, idx) => (
            <span
              key={idx}
              className={`w-1.5 h-3.5 rounded-full border-[1.5px] transition-transform duration-300 group-hover:-translate-y-0.5 ${
                isDark
                  ? 'bg-[#0F0E0D] border-[#F3EFE6]'
                  : 'bg-[#F7F4EE] border-[#161513]'
              }`}
            />
          ))}
        </div>

        {/* Flipping Role Card Body with Black Outer Frame */}
        <div
          className={`relative overflow-hidden rounded-2xl border-2 px-6 py-4 sm:px-8 sm:py-5 shadow-sm transition-all duration-300 group-hover:shadow-md ${
            isDark
              ? 'border-[#3A3631] bg-[#171614]'
              : 'border-[#161513] bg-[#FDFBF7]'
          }`}
        >
          <div
            aria-hidden="true"
            className={`absolute inset-x-0 top-0 h-1.5 ${
              isDark ? 'bg-[#2B2824]' : 'bg-[#161513]'
            }`}
          />
          <div className="flex items-center gap-2 mb-1.5">
            <span className={`inline-block w-1.5 h-1.5 ${theme.accentBg}`} />
            <span className={`text-[10px] font-mono uppercase tracking-[0.22em] ${theme.accentText}`}>
              UI · Brand · Print
            </span>
          </div>
          <div
            key={roleIndex}
            className="animate-flip-role text-2xl sm:text-4xl font-medium tracking-tight whitespace-nowrap"
          >
            {HERO_ROLES[roleIndex]}
          </div>
        </div>
      </button>
    </div>
  );
}

/**
 * AnimatedProjectCard
 * Combines a 3D hinged double-door reveal on scroll with subtle magnetic tilt on hover.
 */
function AnimatedProjectCard({ project, index, isDark, theme, onSelect }) {
  const [cardRef, isVisible] = useInView({ threshold: 0.2 });
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, hovered: false });

  useEffect(() => {
    if (!isVisible) return;
    const timer = setTimeout(() => {
      setDoorsOpen(true);
    }, 180 + index * 130);
    return () => clearTimeout(timer);
  }, [isVisible, index]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - y) * 5,
      rotateY: (x - 0.5) * 5,
      glareX: x * 100,
      glareY: y * 100,
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, hovered: false });
  };

  return (
    <div
      ref={cardRef}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 32px, 0)',
        transition: `opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1) ${index * 100}ms, transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) ${index * 100}ms`,
        perspective: '1200px',
      }}
    >
      <article
        onClick={() => onSelect(project)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(project);
          }
        }}
        style={{
          transform: tilt.hovered
            ? `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateY(-4px)`
            : 'rotateX(0deg) rotateY(0deg) translateY(0px)',
          transition: tilt.hovered
            ? 'transform 0.15s ease-out, border-color 0.3s ease, box-shadow 0.3s ease'
            : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.3s ease',
        }}
        className={`relative group cursor-pointer rounded-2xl border overflow-hidden flex flex-col h-full ${theme.border} ${theme.surface} hover:border-current/30 hover:shadow-xl`}
      >
        {/* Subtle Interactive Cursor Glare */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          style={{
            opacity: tilt.hovered ? 1 : 0,
            background: `radial-gradient(circle 280px at ${tilt.glareX}% ${tilt.glareY}%, ${
              isDark ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.55)'
            }, transparent 75%)`,
          }}
        />

        {/* Visual Mockup / Cover Container with 3D Hinged Door Reveal */}
        <div className={`relative border-b overflow-hidden ${theme.border}`} style={{ perspective: '1100px' }}>
          <ProjectPreview project={project} isDark={isDark} />

          {/* Left & Right 3D Architectural Doors */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 flex"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Left Door Panel */}
            <div
              style={{
                transformOrigin: 'left center',
                transform: doorsOpen ? 'rotateY(-92deg)' : 'rotateY(0deg)',
                opacity: doorsOpen ? 0 : 1,
                transition:
                  'transform 1.1s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.85s ease 0.25s',
              }}
              className={`w-1/2 h-full border-r flex items-center justify-end pr-3 ${
                isDark
                  ? 'bg-gradient-to-r from-[#1A1815] to-[#23201C] border-[#383229]'
                  : 'bg-gradient-to-r from-[#E5DEC9] to-[#EFE9DA] border-[#CFC5B2]'
              }`}
            >
              <span
                className={`w-1 h-7 rounded-full ${
                  isDark ? 'bg-[#FF7A45]' : 'bg-[#E85D24]'
                }`}
              />
            </div>

            {/* Right Door Panel */}
            <div
              style={{
                transformOrigin: 'right center',
                transform: doorsOpen ? 'rotateY(92deg)' : 'rotateY(0deg)',
                opacity: doorsOpen ? 0 : 1,
                transition:
                  'transform 1.1s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.85s ease 0.25s',
              }}
              className={`w-1/2 h-full border-l flex items-center justify-start pl-3 ${
                isDark
                  ? 'bg-gradient-to-l from-[#141311] to-[#1D1B18] border-[#383229]'
                  : 'bg-gradient-to-l from-[#F7F4EE] to-[#EFE9DA] border-[#CFC5B2]'
              }`}
            >
              <span
                className={`w-1 h-7 rounded-full ${
                  isDark ? 'bg-[#FF7A45]' : 'bg-[#E85D24]'
                }`}
              />
            </div>
          </div>
        </div>

        {/* Card Details */}
        <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`text-xs font-mono font-semibold px-2 py-0.5 rounded ${theme.surfaceSubtle} ${theme.accentText} border ${theme.border}`}
              >
                {project.number}
              </span>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className={`text-[11px] px-2.5 py-0.5 rounded-full border transition-colors ${theme.border} ${theme.muted}`}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl sm:text-2xl font-medium tracking-tight group-hover:opacity-80 transition-opacity">
                {project.title}
              </h3>
              <ArrowUpRight
                className={`w-5 h-5 shrink-0 mt-1 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 ${theme.accentText}`}
              />
            </div>

            <p className={`text-sm sm:text-[15px] leading-relaxed ${theme.muted}`}>
              {project.summary}
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}

/**
 * ExperienceTimeline
 * Scroll-driven odometer year counter (2026 -> 2025 -> 2024) paired with Sarvesh's
 * Experience & Education rows.
 */
function ExperienceTimeline({ theme }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const rowRefs = useRef([]);

  const uniqueYears = ['2026', '2025', '2024'];
  const activeYear = EXPERIENCE[activeIndex]?.year || '2026';
  const yearSlotIndex = Math.max(0, uniqueYears.indexOf(activeYear));

  useEffect(() => {
    let ticking = false;
    const updateActiveRow = () => {
      const viewportTrigger = window.innerHeight * 0.55;
      let closestIdx = 0;
      let minDistance = Infinity;

      rowRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const rowCenter = rect.top + rect.height / 2;
        const distance = Math.abs(rowCenter - viewportTrigger);
        if (distance < minDistance) {
          minDistance = distance;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateActiveRow);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateActiveRow();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div id="experience" className={`border-t pt-12 space-y-8 ${theme.border}`}>
      <Reveal className="space-y-2">
        <div className="flex items-center gap-2">
          <span className={`inline-block w-2 h-2 ${theme.accentBg}`} />
          <p className={`text-xs uppercase tracking-[0.2em] font-semibold ${theme.accentText}`}>
            Background
          </p>
        </div>
        <h2 className="text-3xl sm:text-4xl font-light tracking-tight">
          Experience &amp;{' '}
          <span className={`font-serif-editorial italic text-[1.08em] ${theme.accentText}`}>
            Education
          </span>
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Sticky Rolling Year Odometer */}
        <div className="lg:col-span-4 lg:sticky lg:top-28 flex items-center justify-between lg:block">
          <div className="h-16 sm:h-24 overflow-hidden select-none">
            <div
              style={{
                transform: `translate3d(0, -${yearSlotIndex * (100 / uniqueYears.length)}%, 0)`,
                transition: 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {uniqueYears.map((yr) => (
                <div
                  key={yr}
                  className={`h-16 sm:h-24 flex items-center text-5xl sm:text-7xl font-light tracking-tighter font-mono ${theme.text}`}
                >
                  {yr}
                </div>
              ))}
            </div>
          </div>
          <p className={`text-xs uppercase tracking-[0.18em] mt-1 font-medium ${theme.muted}`}>
            Timeline · 2020 — 2026
          </p>
        </div>

        {/* Experience & Education Rows */}
        <div className={`lg:col-span-8 divide-y border-t border-b ${theme.border}`}>
          {EXPERIENCE.map((item, idx) => {
            const isRowActive = idx === activeIndex;
            return (
              <div
                key={`${item.role}-${item.period}`}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`py-5 px-3 -mx-3 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-all duration-300 ${
                  theme.border
                } ${
                  isRowActive
                    ? `opacity-100 translate-x-1 ${theme.surfaceSubtle}`
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                <div className="space-y-0.5 flex items-start gap-3">
                  <span
                    className={`mt-2 w-2 h-2 shrink-0 transition-transform duration-300 ${
                      isRowActive ? `${theme.accentBg} scale-110` : 'bg-current opacity-25'
                    }`}
                  />
                  <div>
                    <div className="text-base font-medium tracking-tight">{item.role}</div>
                    <div className={`text-sm ${theme.muted}`}>{item.org}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 sm:text-right pl-5 sm:pl-0">
                  <span
                    className={`text-[11px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${theme.border} ${theme.accentText} font-medium`}
                  >
                    {item.type}
                  </span>
                  <span className={`text-sm font-mono ${theme.muted}`}>{item.period}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Filter projects based on active pill
  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.tags.includes(activeFilter));

  // Track subtle top reading progress hairline
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close lightbox/modal on Escape key & lock body scroll when modal is open
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxImage) {
          setLightboxImage(null);
          return;
        }
        setSelectedProject(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    if (selectedProject || lightboxImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject, lightboxImage]);

  // Copy email with safe fallback
  const handleCopyEmail = useCallback(async () => {
    const email = 'sarveshkrmahato26@gmail.com';
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = email;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    }
  }, []);

  // Theme tokens — vibrant editorial orange accents paired with warm alabaster & deep espresso surfaces
  const theme = {
    bg: isDark ? 'bg-[#0F0E0D]' : 'bg-[#F7F4EE]',
    text: isDark ? 'text-[#F3EFE6]' : 'text-[#161513]',
    muted: isDark ? 'text-[#A69F93]' : 'text-[#635C52]',
    accentText: isDark ? 'text-[#FF7A45]' : 'text-[#E85D24]',
    accentBg: isDark ? 'bg-[#FF7A45]' : 'bg-[#E85D24]',
    border: isDark ? 'border-[#272420]' : 'border-[#D8D0C1]',
    surface: isDark ? 'bg-[#171614]' : 'bg-[#FDFBF7]',
    surfaceSubtle: isDark ? 'bg-[#1F1D1A]' : 'bg-[#ECE5D8]',
    navBg: isDark ? 'bg-[#0F0E0D]/88' : 'bg-[#F7F4EE]/88',
    btnPrimary: isDark
      ? 'bg-[#FF7A45] text-[#0F0E0D] hover:bg-[#FF9166]'
      : 'bg-[#E85D24] text-[#FDFBF7] hover:bg-[#D14D17]',
    btnBlack: isDark
      ? 'bg-[#F3EFE6] text-[#0F0E0D] hover:bg-[#E2DDD2]'
      : 'bg-[#121212] text-[#F8F7F4] hover:bg-[#2A2A2E]',
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 font-sans-ui antialiased selection:bg-[#E85D24] selection:text-[#FDFBF7] ${theme.bg} ${theme.text}`}
    >
      {/* Google Fonts & Kinetic Animation Keyframes */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Manrope:wght@300;400;500;600;700&display=swap');
        html {
          scroll-behavior: smooth;
        }
        .font-sans-ui {
          font-family: 'Manrope', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .font-serif-editorial {
          font-family: 'Instrument Serif', Georgia, serif;
        }
        @keyframes heroRise {
          0% {
            opacity: 0;
            transform: translate3d(0, 24px, 0);
            filter: blur(5px);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
            filter: blur(0);
          }
        }
        @keyframes flipRole {
          0% {
            opacity: 0;
            transform: perspective(650px) rotateX(-78deg) translateY(-6px);
          }
          65% {
            opacity: 1;
            transform: perspective(650px) rotateX(8deg) translateY(0);
          }
          100% {
            opacity: 1;
            transform: perspective(650px) rotateX(0deg) translateY(0);
          }
        }
        @keyframes modalFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes modalSheetUp {
          0% {
            opacity: 0;
            transform: translate3d(0, 28px, 0) scale(0.975);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) scale(1);
          }
        }
        .animate-hero-1 {
          animation: heroRise 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.05s both;
        }
        .animate-hero-2 {
          animation: heroRise 0.85s cubic-bezier(0.22, 1, 0.36, 1) 0.16s both;
        }
        .animate-hero-3 {
          animation: heroRise 0.85s cubic-bezier(0.22, 1, 0.36, 1) 0.28s both;
        }
        .animate-hero-4 {
          animation: heroRise 0.85s cubic-bezier(0.22, 1, 0.36, 1) 0.4s both;
        }
        .animate-flip-role {
          transform-origin: top center;
          animation: flipRole 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-modal-backdrop {
          animation: modalFadeIn 0.25s ease-out both;
        }
        .animate-modal-sheet {
          animation: modalSheetUp 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* 1. STICKY MINIMAL NAVBAR */}
      <header
        className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-300 ${theme.navBg} ${theme.border}`}
      >
        {/* Subtle Scroll Progress Hairline */}
        <div
          aria-hidden="true"
          style={{ width: `${scrollProgress}%` }}
          className={`absolute bottom-0 left-0 h-[2.5px] transition-[width] duration-150 ease-out ${
            isDark
              ? 'bg-gradient-to-r from-[#B84A1E] via-[#FF7A45] to-[#FFB08E]'
              : 'bg-gradient-to-r from-[#161513] via-[#E85D24] to-[#FF8A5B]'
          }`}
        />
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <a
            href="#"
            className="text-base sm:text-lg font-semibold tracking-tight hover:opacity-75 transition-opacity"
          >
            Sarvesh<span className={`font-serif-editorial italic ${theme.accentText}`}>.</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7 text-sm">
            <a href="#work" className={`${theme.muted} hover:text-current transition-colors`}>
              Work
            </a>
            <a href="#capabilities" className={`${theme.muted} hover:text-current transition-colors`}>
              Capabilities
            </a>
            <a href="#experience" className={`${theme.muted} hover:text-current transition-colors`}>
              Experience
            </a>
            <a href="#contact" className={`${theme.muted} hover:text-current transition-colors`}>
              Contact
            </a>

            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label="Toggle color theme"
              className={`p-2 rounded-full border transition-colors ${theme.border} ${theme.surfaceSubtle} hover:opacity-80`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              href="/Sarvesh-Mahato-UI-Designer-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium tracking-wide transition-all duration-200 hover:-translate-y-0.5 active:scale-95 ${theme.btnBlack}`}
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </nav>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label="Toggle color theme"
              className={`p-2 rounded-full border ${theme.border} ${theme.surfaceSubtle}`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className={`p-2 rounded-full border ${theme.border} ${theme.surfaceSubtle}`}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className={`md:hidden border-t px-5 py-5 space-y-4 ${theme.border} ${theme.bg}`}>
            <div className="flex flex-col space-y-3 text-base">
              <a
                href="#work"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 font-medium"
              >
                Work
              </a>
              <a
                href="#capabilities"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 font-medium"
              >
                Capabilities
              </a>
              <a
                href="#experience"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 font-medium"
              >
                Experience
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 font-medium"
              >
                Contact
              </a>
            </div>
            <a
              href="/Sarvesh-Mahato-UI-Designer-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-1.5 w-full px-4 py-2.5 rounded-full text-sm font-medium ${theme.btnBlack}`}
            >
              <span>Resume</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        )}
      </header>

      <main>
        {/* 2. HERO SECTION */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-20 pb-20 sm:pt-28 sm:pb-28">
          <div className="max-w-4xl space-y-8">
            <div
              className={`animate-hero-1 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[11px] font-medium tracking-[0.16em] uppercase ${theme.border} ${theme.surfaceSubtle} ${theme.muted}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${theme.accentBg} animate-pulse`} />
              <span>UI Designer — Brand &amp; Graphic Design · Bengaluru, India</span>
            </div>

            <h1 className="animate-hero-2 text-4xl sm:text-6xl lg:text-[64px] font-light tracking-[-0.03em] leading-[1.08]">
              Crafting{' '}
              <span
                className={`font-serif-editorial italic font-normal text-[1.08em] ${theme.accentText}`}
              >
                clear interfaces
              </span>
              , cohesive brand systems, and{' '}
              <span
                className={`font-serif-editorial italic font-normal text-[1.08em] ${theme.accentText}`}
              >
                tactile visual stories.
              </span>
            </h1>

            {/* Signature Spiral-Bound Flip Role Card */}
            <div className="animate-hero-3">
              <FlipRoleCard isDark={isDark} theme={theme} />
            </div>

            <p
              className={`animate-hero-4 text-base sm:text-xl leading-relaxed max-w-2xl font-light ${theme.muted}`}
            >
              UI Designer bridging brand identity, graphic and print production, and clean digital
              interfaces built for clarity.
            </p>
          </div>
        </section>

        {/* 3. SELECTED WORK SECTION */}
        <section id="work" className={`border-t py-20 sm:py-28 ${theme.border}`}>
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            {/* Section Header + Filters */}
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className={`inline-block w-2 h-2 ${theme.accentBg}`} />
                  <p className={`text-xs uppercase tracking-[0.2em] font-semibold ${theme.accentText}`}>
                    Curated Portfolio
                  </p>
                </div>
                <h2 className="text-3xl sm:text-4xl font-light tracking-tight">
                  Selected{' '}
                  <span className={`font-serif-editorial italic text-[1.08em] ${theme.accentText}`}>
                    Work
                  </span>
                </h2>
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {FILTERS.map((filter) => {
                  const isActive = activeFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setActiveFilter(filter)}
                      className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 border hover:-translate-y-0.5 active:scale-95 ${
                        isActive
                          ? `${theme.btnBlack} border-transparent shadow-sm`
                          : `${theme.border} ${theme.surface} ${theme.muted} hover:text-current`
                      }`}
                    >
                      {filter}
                    </button>
                  );
                })}
              </div>
            </Reveal>

            {/* 2-Column Editorial Grid with 3D Door Reveal & Tilt Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {filteredProjects.map((project, idx) => (
                <AnimatedProjectCard
                  key={`${activeFilter}-${project.id}`}
                  project={project}
                  index={idx}
                  isDark={isDark}
                  theme={theme}
                  onSelect={setSelectedProject}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 5. CAPABILITIES, TOOLKIT & EXPERIENCE SECTION */}
        <section id="capabilities" className={`border-t py-20 sm:py-28 ${theme.border}`}>
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-20">
            {/* Capabilities 3-Column Grid */}
            <div className="space-y-10">
              <Reveal className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className={`inline-block w-2 h-2 ${theme.accentBg}`} />
                  <p className={`text-xs uppercase tracking-[0.2em] font-semibold ${theme.accentText}`}>
                    Capabilities
                  </p>
                </div>
                <h2 className="text-3xl sm:text-4xl font-light tracking-tight">
                  Design craft across{' '}
                  <span className={`font-serif-editorial italic text-[1.08em] ${theme.accentText}`}>
                    screens &amp; physical spaces.
                  </span>
                </h2>
              </Reveal>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {CAPABILITIES.map((cap, idx) => (
                  <Reveal key={cap.number} delay={idx * 90}>
                    <div
                      className={`relative overflow-hidden h-full rounded-2xl border p-6 sm:p-7 space-y-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${theme.border} ${theme.surface}`}
                    >
                      <div
                        aria-hidden="true"
                        className={`absolute inset-x-0 top-0 h-[3px] ${theme.accentBg} opacity-80`}
                      />
                      <span
                        className={`inline-block text-xs font-mono font-semibold px-2.5 py-0.5 rounded ${theme.surfaceSubtle} ${theme.accentText}`}
                      >
                        {cap.number}
                      </span>
                      <h3 className="text-lg font-medium tracking-tight">{cap.title}</h3>
                      <p className={`text-sm leading-relaxed ${theme.muted}`}>{cap.description}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Toolkit Row */}
            <Reveal className={`border-t pt-12 space-y-8 ${theme.border}`}>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className={`inline-block w-2 h-2 ${theme.accentBg}`} />
                  <p className={`text-xs uppercase tracking-[0.2em] font-semibold ${theme.accentText}`}>
                    Design Toolkit
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {DESIGN_TOOLKIT.map((tool) => (
                    <span
                      key={tool}
                      className={`px-4 py-2 rounded-full border text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm ${theme.border} ${theme.surfaceSubtle}`}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className={`inline-block w-2 h-2 ${theme.accentBg}`} />
                  <p className={`text-xs uppercase tracking-[0.2em] font-semibold ${theme.accentText}`}>
                    Design-to-Code
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {CODE_TOOLKIT.map((tool) => (
                    <span
                      key={tool}
                      className={`px-4 py-2 rounded-full border text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 ${theme.border} ${theme.surface} ${theme.muted}`}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Scroll-Synced Experience & Education Timeline */}
            <ExperienceTimeline theme={theme} />
          </div>
        </section>
      </main>

      {/* 6. CONTACT FOOTER */}
      <footer
        id="contact"
        className={`relative z-10 border-t py-20 sm:py-28 transition-colors duration-300 ${theme.border} ${theme.surfaceSubtle}`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <Reveal className="max-w-3xl space-y-8">
            <div className="flex items-center gap-2">
              <span className={`inline-block w-2 h-2 ${theme.accentBg}`} />
              <p className={`text-xs uppercase tracking-[0.2em] font-semibold ${theme.accentText}`}>
                Get in Touch
              </p>
            </div>
            <h2 className="text-4xl sm:text-6xl font-light tracking-tight leading-[1.08]">
              Let&apos;s build something{' '}
              <span
                className={`font-serif-editorial italic font-normal text-[1.08em] ${theme.accentText}`}
              >
                intentional.
              </span>
            </h2>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                className={`inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 active:scale-95 ${theme.btnBlack}`}
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Copied! sarveshkrmahato26@gmail.com</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Email — sarveshkrmahato26@gmail.com</span>
                  </>
                )}
              </button>
            </div>

            <div className="relative z-20 flex flex-wrap items-center gap-3 pt-4 text-sm">
              <a
                href="https://www.linkedin.com/in/sarveshmahato/"
                target="_blank"
                rel="noopener noreferrer"
                className={`cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-full border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm ${theme.border} ${theme.surface} ${theme.text}`}
              >
                <span>LinkedIn</span>
                <ArrowUpRight className={`w-3.5 h-3.5 ${theme.accentText}`} />
              </a>
              <a
                href="https://github.com/iamsrvh"
                target="_blank"
                rel="noopener noreferrer"
                className={`cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-full border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm ${theme.border} ${theme.surface} ${theme.text}`}
              >
                <span>GitHub</span>
                <ArrowUpRight className={`w-3.5 h-3.5 ${theme.accentText}`} />
              </a>
              <a
                href="/Sarvesh-Mahato-UI-Designer-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={`cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-full border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm ${theme.border} ${theme.surface} ${theme.text}`}
              >
                <span>Resume (PDF)</span>
                <ArrowUpRight className={`w-3.5 h-3.5 ${theme.accentText}`} />
              </a>
            </div>
          </Reveal>

          <div
            className={`mt-20 pt-8 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs ${theme.border} ${theme.muted}`}
          >
            <span>© {new Date().getFullYear()} Sarvesh Kumar Mahato. Designed &amp; built in Bengaluru.</span>
            <span>UI Designer · Brand &amp; Graphic Design</span>
          </div>
        </div>
      </footer>

      {/* 4. INTERACTIVE CASE STUDY MODAL (PROJECT PAGE) */}
      {selectedProject && (
        <div
          className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`animate-modal-sheet relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border shadow-2xl ${theme.bg} ${theme.border} ${theme.text}`}
          >
            {/* Modal Sticky Top Bar */}
            <div
              className={`sticky top-0 z-10 flex items-center justify-between px-5 sm:px-8 py-4 border-b backdrop-blur-md ${theme.navBg} ${theme.border}`}
            >
              <div className="flex items-center gap-2.5 text-xs">
                <span className={`font-mono ${theme.muted}`}>{selectedProject.number}</span>
                <span className={theme.muted}>/</span>
                <span className="font-medium truncate max-w-[200px] sm:max-w-md">
                  {selectedProject.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
                className={`p-2 rounded-full border transition-colors ${theme.border} ${theme.surfaceSubtle} hover:opacity-80`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Expanded Visual Showcase */}
            <div className={`border-b ${theme.border}`}>
              <ProjectPreview project={selectedProject} isDark={isDark} expanded />
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-10 space-y-10">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-[11px] px-2.5 py-0.5 rounded-full border ${theme.border} ${theme.muted}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h2
                  id="modal-project-title"
                  className="text-2xl sm:text-4xl font-light tracking-tight"
                >
                  {selectedProject.title}
                </h2>
              </div>

              {/* Metadata Grid */}
              <div
                className={`grid grid-cols-2 sm:grid-cols-4 gap-5 py-6 border-t border-b ${theme.border}`}
              >
                <div>
                  <div className={`text-[11px] uppercase tracking-wider mb-1 ${theme.muted}`}>
                    Role
                  </div>
                  <div className="text-sm font-medium">{selectedProject.role}</div>
                </div>
                <div>
                  <div className={`text-[11px] uppercase tracking-wider mb-1 ${theme.muted}`}>
                    Timeline
                  </div>
                  <div className="text-sm font-medium">{selectedProject.timeline}</div>
                </div>
                <div>
                  <div className={`text-[11px] uppercase tracking-wider mb-1 ${theme.muted}`}>
                    Tools
                  </div>
                  <div className="text-sm font-medium">{selectedProject.tools.join(', ')}</div>
                </div>
                <div>
                  <div className={`text-[11px] uppercase tracking-wider mb-1 ${theme.muted}`}>
                    Deliverables
                  </div>
                  <div className="text-sm font-medium">
                    {selectedProject.deliverables.join(' · ')}
                  </div>
                </div>
              </div>

              {/* 3 Concise Case Study Sections */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="space-y-2.5">
                  <h3 className="text-xs uppercase tracking-[0.18em] font-semibold">The Brief</h3>
                  <p className={`text-sm leading-relaxed ${theme.muted}`}>
                    {selectedProject.brief}
                  </p>
                </div>
                <div className="space-y-2.5">
                  <h3 className="text-xs uppercase tracking-[0.18em] font-semibold">
                    Design Direction
                  </h3>
                  <p className={`text-sm leading-relaxed ${theme.muted}`}>
                    {selectedProject.direction}
                  </p>
                </div>
                <div className="space-y-2.5">
                  <h3 className="text-xs uppercase tracking-[0.18em] font-semibold">
                    Deliverables &amp; Impact
                  </h3>
                  <p className={`text-sm leading-relaxed ${theme.muted}`}>
                    {selectedProject.impact}
                  </p>
                </div>
              </div>

              {/* Project Pictures Gallery */}
              <ProjectGallery
                project={selectedProject}
                theme={theme}
                onZoomImage={(url) => setLightboxImage(url)}
              />
            </div>
          </div>
        </div>
      )}

      {/* FULLSCREEN IMAGE LIGHTBOX */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-md"
          onClick={() => setLightboxImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Full screen project image"
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            aria-label="Close full screen image"
            className="fixed top-5 right-5 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxImage}
            alt="Full screen project visual"
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}