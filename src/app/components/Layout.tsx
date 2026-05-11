import { Outlet, Link, useLocation, useNavigate } from "react-router";
import { Bell, Search, GraduationCap, Moon, Sun } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useDarkMode } from "../contexts/DarkModeContext";

type SearchSuggestion = {
  id: string;
  label: string;
  description?: string;
  route: string;
  score: number;
};

function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .trim();
}

function GlobalSearch({
  isDarkMode,
  navigate,
}: {
  isDarkMode: boolean;
  navigate: (to: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const suggestions = useMemo((): SearchSuggestion[] => {
    const q = normalize(query);
    if (!q) return [];

    const dashboardEvents = [
      { id: "evt-1", label: "AI & Ethics Symposium", route: "/", date: "May 15, 2026", faculty: "ICT" },
      { id: "evt-2", label: "Maseru Campus Blood Drive", route: "/", date: "May 18, 2026", faculty: "SRC" },
      { id: "evt-3", label: "Financial Planning Workshop", route: "/", date: "May 20, 2026", faculty: "Business" },
      { id: "evt-4", label: "Inter-Faculty Football Tournament", route: "/", date: "May 22, 2026", faculty: "Sports" },
      { id: "evt-5", label: "UX Design Masterclass", route: "/", date: "May 24, 2026", faculty: "Design" },
      { id: "evt-6", label: "Career Fair 2026", route: "/", date: "May 28, 2026", faculty: "Career" },
      { id: "evt-7", label: "Sustainable Architecture Forum", route: "/", date: "June 1, 2026", faculty: "Architecture" },
      { id: "evt-8", label: "Student Council Elections Briefing", route: "/", date: "June 3, 2026", faculty: "SRC" },
      { id: "evt-9", label: "Entrepreneurship Bootcamp", route: "/", date: "June 5, 2026", faculty: "Business" },
    ];

    const grievanceItems = [
      { id: "grv-1", label: "Missing grades for CSC301", route: "/grievance", category: "Academic" },
      { id: "grv-2", label: "Library AC not working", route: "/grievance", category: "Facilities" },
      { id: "grv-3", label: "Incorrect fee statement", route: "/grievance", category: "Financial" },
      { id: "grv-4", label: "Event funding request delay", route: "/grievance", category: "SRC" },
    ];

    const recognitionItems = [
      { id: "rec-1", label: "Top Performer: Discrete Mathematics", route: "/recognition", faculty: "ICT" },
      { id: "rec-2", label: "Outstanding Research Project: Climate Data Analytics", route: "/recognition", faculty: "ICT" },
      { id: "rec-3", label: "Dean's List: Financial Accounting Excellence", route: "/recognition", faculty: "Business" },
      { id: "rec-4", label: "Best UI/UX Portfolio Showcase", route: "/recognition", faculty: "Design" },
      { id: "rec-5", label: "Innovation Award: Sustainable Building Design", route: "/recognition", faculty: "Architecture" },
      { id: "rec-6", label: "Perfect Attendance: Data Structures & Algorithms", route: "/recognition", faculty: "ICT" },
      { id: "rec-7", label: "Leadership Excellence: Student Business Club President", route: "/recognition", faculty: "Business" },
      { id: "rec-8", label: "Creative Excellence: Annual Design Exhibition Winner", route: "/recognition", faculty: "Design" },
      { id: "rec-9", label: "Academic Achievement: Structural Engineering Honors", route: "/recognition", faculty: "Architecture" },
    ];

    const pageLinks: SearchSuggestion[] = [
      { id: "nav-dashboard", label: "Dashboard", description: "Upcoming events", route: "/", score: 0 },
      { id: "nav-grievance", label: "Grievance Portal", description: "Submit and track grievances", route: "/grievance", score: 0 },
      { id: "nav-recognition", label: "Recognition Wall", description: "Achievements from students", route: "/recognition", score: 0 },
    ];

    const pool: Array<Omit<SearchSuggestion, "score"> & { fields: string[] }> = [
      ...pageLinks.map((p) => ({ ...p, fields: [p.label, p.description || ""] })),
      ...dashboardEvents.map((e) => ({
        id: e.id,
        label: e.label,
        route: e.route,
        description: `${e.faculty} • ${e.date}`,
        fields: [e.label, e.faculty, e.date],
      })),
      ...grievanceItems.map((g) => ({
        id: g.id,
        label: g.label,
        route: g.route,
        description: `Category: ${g.category}`,
        fields: [g.label, g.category],
      })),
      ...recognitionItems.map((r) => ({
        id: r.id,
        label: r.label,
        route: r.route,
        description: `Faculty: ${r.faculty}`,
        fields: [r.label, r.faculty],
      })),
    ];

    const scored: SearchSuggestion[] = [];

    for (const item of pool) {
      const fieldText = item.fields.map(normalize).join(" ");
      if (!fieldText) continue;

      // Simple ranking: prefix matches > substring matches.
      let score = 0;
      const nq = q;
      const fieldsNormalized = item.fields.map(normalize);

      if (fieldsNormalized.some((f) => f.startsWith(nq))) score += 60;
      if (fieldsNormalized.some((f) => f.includes(nq))) score += 30;

      // Boost if label matches directly.
      const labelN = normalize(item.label);
      if (labelN === nq) score += 80;
      if (labelN.startsWith(nq)) score += 40;
      if (labelN.includes(nq)) score += 20;

      // Require at least substring match somewhere.
      if (score === 0) continue;

      scored.push({ id: item.id, label: item.label, description: item.description, route: item.route, score });
    }

    return scored.sort((a, b) => b.score - a.score).slice(0, 8);
  }, [query]);

  useEffect(() => {
    const onDocMouseDown = (e: MouseEvent) => {
      if (!wrapperRef.current) return;
      const target = e.target as Node;
      if (wrapperRef.current.contains(target)) return;
      setOpen(false);
    };

    document.addEventListener("mousedown", onDocMouseDown);
    return () => document.removeEventListener("mousedown", onDocMouseDown);
  }, []);

  useEffect(() => {
    if (normalize(query)) setOpen(true);
    else setOpen(false);
  }, [query]);

  const onSelect = (route: string) => {
    setOpen(false);
    setQuery("");
    navigate(route);
  };

  const onKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === "Escape") {
      setOpen(false);
      setQuery("");
      inputRef.current?.blur();
    }

    if (e.key === "Enter") {
      // Only navigate if the user's query matches at least one suggestion.
      // If there are no matches, keep the user on the current page.
      const q = normalize(query);
      if (!q) return;

      if (suggestions.length > 0) {
        e.preventDefault();
        onSelect(suggestions[0].route);
      }
    }
  };

  return (
    <div className="flex-1 max-w-2xl mx-8 hidden lg:block" ref={wrapperRef}>
      <div className="relative">
        <Search
          className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${
            isDarkMode ? "text-gray-500" : "text-gray-400"
          }`}
        />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => {
            if (normalize(query)) setOpen(true);
          }}
          onKeyDown={onKeyDown}
          placeholder="Search events, resources, announcements..."
          className={`w-full pl-12 pr-4 py-2.5 ${
            isDarkMode
              ? "bg-[#334155] border-gray-600 text-white placeholder-gray-400"
              : "bg-gray-50 border-gray-200"
          } border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent`}
        />

        {open && suggestions.length > 0 && (
          <div
            className={`absolute left-0 right-0 mt-2 rounded-lg border shadow-lg overflow-hidden z-50 ${
              isDarkMode ? "bg-[#0F172A] border-gray-700" : "bg-white border-gray-200"
            }`}
            role="listbox"
          >
            {suggestions.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`w-full text-left px-4 py-3 hover:bg-opacity-80 transition-colors ${
                  isDarkMode ? "hover:bg-gray-800 text-white" : "hover:bg-gray-50 text-gray-900"
                }`}
                onClick={() => onSelect(s.route)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold">{s.label}</div>
                    {s.description && (
                      <div className={`text-xs mt-1 ${isDarkMode ? "text-gray-400" : "text-gray-500"}`}>
                        {s.description}
                      </div>
                    )}
                  </div>
                  <div
                    className={`text-xs px-2 py-1 rounded-full ${
                      isDarkMode ? "bg-gray-800 text-gray-300" : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    Go
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {open && suggestions.length === 0 && normalize(query) && (
          <div
            className={`absolute left-0 right-0 mt-2 rounded-lg border px-4 py-3 text-sm z-50 ${
              isDarkMode ? "bg-[#0F172A] border-gray-700 text-gray-300" : "bg-white border-gray-200 text-gray-600"
            }`}
          >
            No results for “{query}”
          </div>
        )}
      </div>
    </div>
  );
}

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'}`}>

      {/* Top Navbar */}
      <nav className={`${isDarkMode ? 'bg-[#1E293B] border-gray-700' : 'bg-white border-gray-200'} border-b sticky top-0 z-50`}>
        <div className="max-w-[1600px] mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#1E3A8A] to-[#6D28D9] rounded-lg flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className={`font-semibold text-xl ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>USEP Portal</span>
          </Link>

          {/* Center Search */}
          <GlobalSearch
            isDarkMode={isDarkMode}
            navigate={navigate}
          />


          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <button
              onClick={toggleDarkMode}
              className={`p-2 ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} rounded-lg transition-colors`}
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5 text-yellow-400" />
              ) : (
                <Moon className="w-5 h-5 text-gray-600" />
              )}
            </button>
            <button className={`relative p-2 ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} rounded-lg transition-colors`}>
              <Bell className={`w-5 h-5 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="w-10 h-10 bg-gradient-to-br from-[#6D28D9] to-[#1E3A8A] rounded-full flex items-center justify-center text-white font-medium">
              MM
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-[1600px] mx-auto px-6">
          <div className={`flex gap-1 border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-200'} overflow-x-auto`}>
            <Link
              to="/"
              className={`px-4 py-3 font-medium text-sm relative whitespace-nowrap ${
                location.pathname === "/"
                  ? `${isDarkMode ? 'text-blue-400' : 'text-[#1E3A8A]'} border-b-2 ${isDarkMode ? 'border-blue-400' : 'border-[#1E3A8A]'}`
                  : `${isDarkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'}`
              }`}
            >
              Dashboard
            </Link>
            <Link
              to="/grievance"
              className={`px-4 py-3 font-medium text-sm relative whitespace-nowrap ${
                location.pathname === "/grievance"
                  ? `${isDarkMode ? 'text-blue-400' : 'text-[#1E3A8A]'} border-b-2 ${isDarkMode ? 'border-blue-400' : 'border-[#1E3A8A]'}`
                  : `${isDarkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'}`
              }`}
            >
              Grievance Portal
            </Link>
            <Link
              to="/recognition"
              className={`px-4 py-3 font-medium text-sm relative whitespace-nowrap ${
                location.pathname === "/recognition"
                  ? `${isDarkMode ? 'text-blue-400' : 'text-[#1E3A8A]'} border-b-2 ${isDarkMode ? 'border-blue-400' : 'border-[#1E3A8A]'}`
                  : `${isDarkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'}`
              }`}
            >
              Recognition Wall
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <Outlet />
    </div>
  );
}
