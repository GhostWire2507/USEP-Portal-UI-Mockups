import { Calendar, Clock, MapPin, Filter, Menu, X } from "lucide-react";
import { useState } from "react";
import { useDarkMode } from "../contexts/DarkModeContext";

const faculties = [
  { id: "ict", name: "ICT", color: "bg-blue-500" },
  { id: "business", name: "Business", color: "bg-green-500" },
  { id: "design", name: "Design", color: "bg-purple-500" },
  { id: "architecture", name: "Architecture", color: "bg-orange-500" },
];

const eventTypes = [
  { id: "workshop", name: "Workshop" },
  { id: "sports", name: "Sports" },
  { id: "career", name: "Career" },
  { id: "src", name: "SRC News" },
];

const events = [
  {
    id: 1,
    title: "AI & Ethics Symposium",
    faculty: "ict",
    date: "May 15, 2026",
    time: "14:00 - 16:30",
    location: "Main Auditorium",
    type: "workshop",
    year: 2,
  },
  {
    id: 2,
    title: "Maseru Campus Blood Drive",
    faculty: "src",
    date: "May 18, 2026",
    time: "09:00 - 15:00",
    location: "Student Center",
    type: "src",
    year: null,
  },
  {
    id: 3,
    title: "Financial Planning Workshop",
    faculty: "business",
    date: "May 20, 2026",
    time: "13:00 - 15:00",
    location: "Business Hall 201",
    type: "workshop",
    year: 3,
  },
  {
    id: 4,
    title: "Inter-Faculty Football Tournament",
    faculty: "sports",
    date: "May 22, 2026",
    time: "16:00 - 18:00",
    location: "Sports Complex",
    type: "sports",
    year: null,
  },
  {
    id: 5,
    title: "UX Design Masterclass",
    faculty: "design",
    date: "May 24, 2026",
    time: "10:00 - 13:00",
    location: "Design Studio 3",
    type: "workshop",
    year: 2,
  },
  {
    id: 6,
    title: "Career Fair 2026",
    faculty: "career",
    date: "May 28, 2026",
    time: "09:00 - 17:00",
    location: "Exhibition Center",
    type: "career",
    year: null,
  },
  {
    id: 7,
    title: "Sustainable Architecture Forum",
    faculty: "architecture",
    date: "June 1, 2026",
    time: "11:00 - 14:00",
    location: "Architecture Building",
    type: "workshop",
    year: 4,
  },
  {
    id: 8,
    title: "Student Council Elections Briefing",
    faculty: "src",
    date: "June 3, 2026",
    time: "15:00 - 16:30",
    location: "Main Hall",
    type: "src",
    year: null,
  },
  {
    id: 9,
    title: "Entrepreneurship Bootcamp",
    faculty: "business",
    date: "June 5, 2026",
    time: "09:00 - 16:00",
    location: "Innovation Hub",
    type: "career",
    year: 2,
  },
];

const CURRENT_YEAR = 2;

export function Dashboard() {
  const { isDarkMode } = useDarkMode();
  const [selectedFaculties, setSelectedFaculties] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [onlyMyYear, setOnlyMyYear] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [registrationModal, setRegistrationModal] = useState<{ open: boolean; eventId: number | null }>({ open: false, eventId: null });
  const [registrationForm, setRegistrationForm] = useState({ name: "", email: "", studentId: "" });

  const toggleFaculty = (id: string) => {
    setSelectedFaculties((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const toggleEventType = (id: string) => {
    setSelectedTypes((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  const filteredEvents = events.filter((event) => {
    if (selectedFaculties.length > 0 && !selectedFaculties.includes(event.faculty)) {
      return false;
    }
    if (selectedTypes.length > 0 && !selectedTypes.includes(event.type)) {
      return false;
    }
    if (onlyMyYear && event.year !== null && event.year !== CURRENT_YEAR) {
      return false;
    }
    return true;
  });

  const handleRegister = (eventId: number) => {
    setRegistrationModal({ open: true, eventId });
    setRegistrationForm({ name: "", email: "", studentId: "" });
  };

  const handleSubmitRegistration = () => {
    setRegistrationModal({ open: false, eventId: null });
    setRegistrationForm({ name: "", email: "", studentId: "" });
  };

  const getFacultyColor = (facultyId: string) => {
    const faculty = faculties.find((f) => f.id === facultyId);
    return faculty?.color || "bg-gray-500";
  };

  const getFacultyName = (facultyId: string) => {
    const faculty = faculties.find((f) => f.id === facultyId);
    if (faculty) return faculty.name;
    if (facultyId === "sports") return "Sports";
    if (facultyId === "career") return "Career";
    if (facultyId === "src") return "SRC";
    return facultyId;
  };

  const selectedEvent = registrationModal.eventId ? events.find(e => e.id === registrationModal.eventId) : null;

  const filterSidebar = (
    <div className={`${isDarkMode ? 'bg-[#1E293B] border-gray-700' : 'bg-white border-gray-200'} rounded-xl border p-6 ${mobileFiltersOpen ? '' : 'sticky top-24'}`}>
      {/* Filters Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Filter className={`w-5 h-5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`} />
          <h2 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Filters</h2>
        </div>
        <button
          onClick={() => setMobileFiltersOpen(false)}
          className="lg:hidden"
        >
          <X className={`w-5 h-5 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`} />
        </button>
      </div>

      {/* My Faculty */}
      <div className="mb-6">
        <h3 className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-3`}>My Faculty</h3>
        <div className="space-y-2">
          {faculties.map((faculty) => (
            <label
              key={faculty.id}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <input
                type="checkbox"
                checked={selectedFaculties.includes(faculty.id)}
                onChange={() => toggleFaculty(faculty.id)}
                className="w-4 h-4 text-[#1E3A8A] border-gray-300 rounded focus:ring-[#1E3A8A]"
              />
              <span className={`w-3 h-3 rounded-full ${faculty.color}`}></span>
              <span className={`text-sm ${isDarkMode ? 'text-gray-300 group-hover:text-white' : 'text-gray-700 group-hover:text-gray-900'}`}>
                {faculty.name}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Event Type */}
      <div className="mb-6">
        <h3 className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-3`}>Event Type</h3>
        <div className="space-y-2">
          {eventTypes.map((type) => (
            <label
              key={type.id}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <input
                type="checkbox"
                checked={selectedTypes.includes(type.id)}
                onChange={() => toggleEventType(type.id)}
                className="w-4 h-4 text-[#1E3A8A] border-gray-300 rounded focus:ring-[#1E3A8A]"
              />
              <span className={`text-sm ${isDarkMode ? 'text-gray-300 group-hover:text-white' : 'text-gray-700 group-hover:text-gray-900'}`}>
                {type.name}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Only My Year Toggle */}
      <div className={`pt-4 border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between group">
          <span className={`text-sm ${isDarkMode ? 'text-gray-300 group-hover:text-white' : 'text-gray-700 group-hover:text-gray-900'}`}>
            Only show my year (Year 2)
          </span>
          <div className="relative">
            <input
              type="checkbox"
              checked={onlyMyYear}
              onChange={() => setOnlyMyYear(!onlyMyYear)}
              className="sr-only peer"
            />
            <div
              onClick={() => setOnlyMyYear(!onlyMyYear)}
              className={`w-11 h-6 ${onlyMyYear ? 'bg-[#1E3A8A]' : 'bg-gray-200'} rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all cursor-pointer ${onlyMyYear ? 'after:translate-x-full' : ''}`}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-8">
      {/* Mobile Filter Button */}
      <div className="lg:hidden mb-4">
        <button
          onClick={() => setMobileFiltersOpen(true)}
          className={`flex items-center gap-2 px-4 py-2 ${isDarkMode ? 'bg-[#1E293B] border-gray-700 text-white' : 'bg-white border-gray-200 text-gray-900'} border rounded-lg`}
        >
          <Menu className="w-5 h-5" />
          Filters
        </button>
      </div>

      {/* Mobile Filter Overlay */}
      {mobileFiltersOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black bg-opacity-50" onClick={() => setMobileFiltersOpen(false)}>
          <div
            className={`absolute left-0 top-0 bottom-0 w-80 max-w-[85%] ${isDarkMode ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'} p-6 overflow-y-auto`}
            onClick={(e) => e.stopPropagation()}
          >
            {filterSidebar}
          </div>
        </div>
      )}

      <div className="flex gap-8">
        {/* Desktop Left Sidebar */}
        <aside className="hidden lg:block w-72 flex-shrink-0">
          {filterSidebar}
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <div className="mb-6">
            <h1 className={`text-2xl sm:text-3xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-2`}>Upcoming Events</h1>
            <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {filteredEvents.length} event{filteredEvents.length !== 1 ? "s" : ""} found
            </p>
          </div>

          {/* Event Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <div
                key={event.id}
                className={`${isDarkMode ? 'bg-[#1E293B] border-gray-700' : 'bg-white border-gray-200'} rounded-xl border overflow-hidden hover:shadow-lg transition-shadow`}
              >
                <div className="p-6">
                  {/* Faculty Tag */}
                  <div className="mb-4">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium text-white ${getFacultyColor(
                        event.faculty
                      )}`}
                    >
                      {getFacultyName(event.faculty)}
                    </span>
                  </div>

                  {/* Event Title */}
                  <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-4`}>
                    {event.title}
                  </h3>

                  {/* Event Details */}
                  <div className="space-y-2 mb-6">
                    <div className={`flex items-center gap-2 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      <Calendar className="w-4 h-4" />
                      <span>{event.date}</span>
                    </div>
                    <div className={`flex items-center gap-2 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      <Clock className="w-4 h-4" />
                      <span>{event.time}</span>
                    </div>
                    <div className={`flex items-center gap-2 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      <MapPin className="w-4 h-4" />
                      <span>{event.location}</span>
                    </div>
                  </div>

                  {/* Register Button */}
                  <button
                    onClick={() => handleRegister(event.id)}
                    className="w-full bg-[#1E3A8A] hover:bg-[#1e3a8ae6] text-white py-2.5 px-4 rounded-lg font-medium transition-colors"
                  >
                    Register
                  </button>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* Registration Modal */}
      {registrationModal.open && selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4" onClick={() => setRegistrationModal({ open: false, eventId: null })}>
          <div
            className={`${isDarkMode ? 'bg-[#1E293B]' : 'bg-white'} rounded-xl p-6 sm:p-8 max-w-md w-full`}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className={`text-xl sm:text-2xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-2`}>Register for Event</h2>
            <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'} mb-6`}>{selectedEvent.title}</p>

            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>Full Name</label>
                <input
                  type="text"
                  value={registrationForm.name}
                  onChange={(e) => setRegistrationForm({ ...registrationForm, name: e.target.value })}
                  className={`w-full px-4 py-2.5 ${isDarkMode ? 'bg-[#334155] border-gray-600 text-white' : 'bg-white border-gray-300'} border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent`}
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>Student ID</label>
                <input
                  type="text"
                  value={registrationForm.studentId}
                  onChange={(e) => setRegistrationForm({ ...registrationForm, studentId: e.target.value })}
                  className={`w-full px-4 py-2.5 ${isDarkMode ? 'bg-[#334155] border-gray-600 text-white' : 'bg-white border-gray-300'} border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent`}
                  placeholder="21XXXX"
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>Email</label>
                <input
                  type="email"
                  value={registrationForm.email}
                  onChange={(e) => setRegistrationForm({ ...registrationForm, email: e.target.value })}
                  className={`w-full px-4 py-2.5 ${isDarkMode ? 'bg-[#334155] border-gray-600 text-white' : 'bg-white border-gray-300'} border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent`}
                  placeholder="your.email@usep.ac.za"
                />
              </div>
            </div>

            <div className="flex gap-4 mt-6">
              <button
                onClick={() => setRegistrationModal({ open: false, eventId: null })}
                className={`flex-1 px-4 py-2.5 ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'} rounded-lg font-medium transition-colors`}
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitRegistration}
                className="flex-1 px-4 py-2.5 bg-[#1E3A8A] hover:bg-[#1e3a8ae6] text-white rounded-lg font-medium transition-colors"
              >
                Confirm Registration
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
