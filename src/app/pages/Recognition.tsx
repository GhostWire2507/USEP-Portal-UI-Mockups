import { ThumbsUp, Award, UserPlus } from "lucide-react";
import { useState } from "react";
import { useDarkMode } from "../contexts/DarkModeContext";

const recognitions = [
  {
    id: 1,
    studentId: "21XXXX",
    achievement: "Top Performer: Discrete Mathematics",
    faculty: "ICT",
    facultyColor: "bg-blue-500",
    date: "2026-04-15",
    likes: 24,
  },
  {
    id: 2,
    studentId: "21XXXX",
    achievement: "Outstanding Research Project: Climate Data Analytics",
    faculty: "ICT",
    facultyColor: "bg-blue-500",
    date: "2026-04-12",
    likes: 31,
  },
  {
    id: 3,
    studentId: "21XXXX",
    achievement: "Dean's List: Financial Accounting Excellence",
    faculty: "Business",
    facultyColor: "bg-green-500",
    date: "2026-04-10",
    likes: 18,
  },
  {
    id: 4,
    studentId: "21XXXX",
    achievement: "Best UI/UX Portfolio Showcase",
    faculty: "Design",
    facultyColor: "bg-purple-500",
    date: "2026-04-08",
    likes: 42,
  },
  {
    id: 5,
    studentId: "21XXXX",
    achievement: "Innovation Award: Sustainable Building Design",
    faculty: "Architecture",
    facultyColor: "bg-orange-500",
    date: "2026-04-05",
    likes: 27,
  },
  {
    id: 6,
    studentId: "21XXXX",
    achievement: "Perfect Attendance: Data Structures & Algorithms",
    faculty: "ICT",
    facultyColor: "bg-blue-500",
    date: "2026-04-03",
    likes: 15,
  },
  {
    id: 7,
    studentId: "21XXXX",
    achievement: "Leadership Excellence: Student Business Club President",
    faculty: "Business",
    facultyColor: "bg-green-500",
    date: "2026-04-01",
    likes: 38,
  },
  {
    id: 8,
    studentId: "21XXXX",
    achievement: "Creative Excellence: Annual Design Exhibition Winner",
    faculty: "Design",
    facultyColor: "bg-purple-500",
    date: "2026-03-28",
    likes: 45,
  },
  {
    id: 9,
    studentId: "21XXXX",
    achievement: "Academic Achievement: Structural Engineering Honors",
    faculty: "Architecture",
    facultyColor: "bg-orange-500",
    date: "2026-03-25",
    likes: 22,
  },
];

export function Recognition() {
  const { isDarkMode } = useDarkMode();
  const [likedItems, setLikedItems] = useState<number[]>([]);
  const [nominationModal, setNominationModal] = useState(false);
  const [nominationForm, setNominationForm] = useState({
    studentId: "",
    achievement: "",
    description: "",
  });

  const toggleLike = (id: number) => {
    setLikedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmitNomination = () => {
    setNominationModal(false);
    setNominationForm({ studentId: "", achievement: "", description: "" });
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="mb-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Award className={`w-6 sm:w-8 h-6 sm:h-8 ${isDarkMode ? 'text-blue-400' : 'text-[#1E3A8A]'}`} />
          <h1 className={`text-2xl sm:text-3xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Campus Excellence Wall</h1>
        </div>
        <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'} text-base sm:text-lg px-4`}>
          Celebrating outstanding achievements and contributions from our student community
        </p>
      </div>

      {/* Recognition Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {recognitions.map((recognition) => (
          <div
            key={recognition.id}
            className={`${isDarkMode ? 'bg-[#1E293B] border-gray-700' : 'bg-white border-gray-200'} rounded-xl border p-6 hover:shadow-lg transition-shadow`}
          >
            {/* Avatar */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className={`w-16 h-16 ${isDarkMode ? 'bg-gradient-to-br from-gray-600 to-gray-700' : 'bg-gradient-to-br from-gray-200 to-gray-300'} rounded-full flex items-center justify-center`}>
                  <svg
                    className={`w-10 h-10 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
                <div>
                  <div className={`font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{recognition.studentId}</div>
                  <div className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                    {new Date(recognition.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Achievement */}
            <div className="mb-4">
              <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-800'} leading-relaxed`}>{recognition.achievement}</p>
            </div>

            {/* Faculty Tag */}
            <div className="mb-4">
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium text-white ${recognition.facultyColor}`}
              >
                {recognition.faculty}
              </span>
            </div>

            {/* Like Button */}
            <div className={`flex items-center gap-3 pt-4 border-t ${isDarkMode ? 'border-gray-700' : 'border-gray-100'}`}>
              <button
                onClick={() => toggleLike(recognition.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  likedItems.includes(recognition.id)
                    ? "bg-[#1E3A8A] text-white"
                    : `${isDarkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`
                }`}
              >
                <ThumbsUp
                  className={`w-4 h-4 ${
                    likedItems.includes(recognition.id) ? "fill-white" : ""
                  }`}
                />
                <span>
                  {recognition.likes + (likedItems.includes(recognition.id) ? 1 : 0)}
                </span>
              </button>
              <span className={`text-sm ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                {likedItems.includes(recognition.id) ? "You and others" : ""}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Nominate Button */}
      <div className="flex justify-center">
        <button
          onClick={() => setNominationModal(true)}
          className="flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-[#1E3A8A] to-[#6D28D9] hover:from-[#1e3a8ae6] hover:to-[#6d28d9e6] text-white rounded-xl font-medium text-base sm:text-lg shadow-lg hover:shadow-xl transition-all"
        >
          <UserPlus className="w-5 h-5" />
          Nominate a Peer
        </button>
      </div>

      {/* Nomination Modal */}
      {nominationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4" onClick={() => setNominationModal(false)}>
          <div
            className={`${isDarkMode ? 'bg-[#1E293B]' : 'bg-white'} rounded-xl p-6 sm:p-8 max-w-md w-full`}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className={`text-xl sm:text-2xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-2`}>Nominate a Peer</h2>
            <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'} mb-6`}>
              Recognize outstanding achievements from your fellow students
            </p>

            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                  Student ID
                </label>
                <input
                  type="text"
                  value={nominationForm.studentId}
                  onChange={(e) => setNominationForm({ ...nominationForm, studentId: e.target.value })}
                  className={`w-full px-4 py-2.5 ${isDarkMode ? 'bg-[#334155] border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'} border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent`}
                  placeholder="21XXXX"
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                  Achievement Title
                </label>
                <input
                  type="text"
                  value={nominationForm.achievement}
                  onChange={(e) => setNominationForm({ ...nominationForm, achievement: e.target.value })}
                  className={`w-full px-4 py-2.5 ${isDarkMode ? 'bg-[#334155] border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'} border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent`}
                  placeholder="e.g., Outstanding Research Project"
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                  Description
                </label>
                <textarea
                  value={nominationForm.description}
                  onChange={(e) => setNominationForm({ ...nominationForm, description: e.target.value })}
                  className={`w-full px-4 py-2.5 ${isDarkMode ? 'bg-[#334155] border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'} border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent resize-none`}
                  placeholder="Describe why this peer deserves recognition"
                  rows={4}
                />
              </div>
            </div>

            <div className="flex gap-4 mt-6">
              <button
                onClick={() => setNominationModal(false)}
                className={`flex-1 px-4 py-2.5 ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'} rounded-lg font-medium transition-colors`}
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitNomination}
                className="flex-1 px-4 py-2.5 bg-gradient-to-r from-[#1E3A8A] to-[#6D28D9] hover:from-[#1e3a8ae6] hover:to-[#6d28d9e6] text-white rounded-lg font-medium transition-colors"
              >
                Submit Nomination
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
