import { ChevronRight, Save, ArrowRight, FileText, Upload, ArrowLeft, CheckCircle } from "lucide-react";
import { useState } from "react";
import { useDarkMode } from "../contexts/DarkModeContext";

const previousGrievances = [
  {
    id: "GRV-2024-089",
    category: "Academic",
    headline: "Missing grades for CSC301",
    status: "resolved",
    date: "2026-03-15",
  },
  {
    id: "GRV-2024-124",
    category: "Facilities",
    headline: "Library AC not working",
    status: "pending",
    date: "2026-04-02",
  },
  {
    id: "GRV-2024-156",
    category: "Financial",
    headline: "Incorrect fee statement",
    status: "under-review",
    date: "2026-04-10",
  },
  {
    id: "GRV-2024-178",
    category: "SRC",
    headline: "Event funding request delay",
    status: "resolved",
    date: "2026-04-18",
  },
];

export function Grievance() {
  const { isDarkMode } = useDarkMode();
  const [currentStep, setCurrentStep] = useState(1);
  const [category, setCategory] = useState("");
  const [headline, setHeadline] = useState("");
  const [description, setDescription] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [evidence, setEvidence] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const handleNextStep = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      setSubmitted(true);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const canProceed = () => {
    if (currentStep === 1) {
      return category && headline && description;
    }
    return true;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "resolved":
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
            Resolved
          </span>
        );
      case "pending":
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-700">
            Pending
          </span>
        );
      case "under-review":
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
            Under Review
          </span>
        );
      default:
        return null;
    }
  };

  if (submitted) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className={`${isDarkMode ? 'bg-[#1E293B] border-gray-700' : 'bg-white border-gray-200'} rounded-xl border p-8 text-center`}>
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className={`text-2xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-2`}>Grievance Submitted Successfully</h2>
          <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
            Your grievance has been submitted and assigned ID: GRV-2026-{Math.floor(Math.random() * 900) + 100}
          </p>
          <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'} mb-6`}>
            You will receive updates via email as your case is reviewed.
          </p>
          <button
            onClick={() => {
              setSubmitted(false);
              setCurrentStep(1);
              setCategory("");
              setHeadline("");
              setDescription("");
              setAnonymous(false);
              setEvidence([]);
            }}
            className="px-6 py-3 bg-[#1E3A8A] hover:bg-[#1e3a8ae6] text-white rounded-lg font-medium transition-colors"
          >
            Submit Another Grievance
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <div className={`flex items-center gap-2 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'} mb-6`}>
        <span>Dashboard</span>
        <ChevronRight className="w-4 h-4" />
        <span className={`${isDarkMode ? 'text-white' : 'text-gray-900'} font-medium`}>Grievance</span>
      </div>

      {/* Progress Bar */}
      <div className={`${isDarkMode ? 'bg-[#1E293B] border-gray-700' : 'bg-white border-gray-200'} rounded-xl border p-6 sm:p-8 mb-6`}>
        <div className="flex items-center justify-between mb-8 overflow-x-auto">
          {/* Step 1 */}
          <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
            <div
              className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-medium flex-shrink-0 ${
                currentStep >= 1
                  ? "bg-[#1E3A8A] text-white"
                  : `${isDarkMode ? 'bg-gray-700 text-gray-400' : 'bg-gray-200 text-gray-500'}`
              }`}
            >
              1
            </div>
            <div className="hidden sm:block">
              <div
                className={`text-sm font-medium ${
                  currentStep >= 1 ? `${isDarkMode ? 'text-white' : 'text-gray-900'}` : `${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`
                }`}
              >
                Details
              </div>
            </div>
          </div>

          <div className={`w-12 sm:w-24 h-1 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'} mx-1 sm:mx-2 flex-shrink-0`}>
            <div
              className={`h-full transition-all ${
                currentStep >= 2 ? "bg-[#1E3A8A] w-full" : "w-0"
              }`}
            ></div>
          </div>

          {/* Step 2 */}
          <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
            <div
              className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-medium flex-shrink-0 ${
                currentStep >= 2
                  ? "bg-[#1E3A8A] text-white"
                  : `${isDarkMode ? 'bg-gray-700 text-gray-400' : 'bg-gray-200 text-gray-500'}`
              }`}
            >
              2
            </div>
            <div className="hidden sm:block">
              <div
                className={`text-sm font-medium ${
                  currentStep >= 2 ? `${isDarkMode ? 'text-white' : 'text-gray-900'}` : `${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`
                }`}
              >
                Evidence
              </div>
            </div>
          </div>

          <div className={`w-12 sm:w-24 h-1 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'} mx-1 sm:mx-2 flex-shrink-0`}>
            <div
              className={`h-full transition-all ${
                currentStep >= 3 ? "bg-[#1E3A8A] w-full" : "w-0"
              }`}
            ></div>
          </div>

          {/* Step 3 */}
          <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
            <div
              className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-medium flex-shrink-0 ${
                currentStep >= 3
                  ? "bg-[#1E3A8A] text-white"
                  : `${isDarkMode ? 'bg-gray-700 text-gray-400' : 'bg-gray-200 text-gray-500'}`
              }`}
            >
              3
            </div>
            <div className="hidden sm:block">
              <div
                className={`text-sm font-medium whitespace-nowrap ${
                  currentStep >= 3 ? `${isDarkMode ? 'text-white' : 'text-gray-900'}` : `${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`
                }`}
              >
                Review
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="max-w-2xl mx-auto">
          <h2 className={`text-xl sm:text-2xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-6`}>
            {currentStep === 1 && "Step 1: Grievance Details"}
            {currentStep === 2 && "Step 2: Supporting Evidence"}
            {currentStep === 3 && "Step 3: Review & Submit"}
          </h2>

          {currentStep === 1 && (
            <div className="space-y-6">
              {/* Category Dropdown */}
              <div>
                <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={`w-full px-4 py-2.5 ${isDarkMode ? 'bg-[#334155] border-gray-600 text-white' : 'bg-white border-gray-300'} border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent`}
                >
                  <option value="">Select a category</option>
                  <option value="academic">Academic</option>
                  <option value="financial">Financial</option>
                  <option value="facilities">Facilities</option>
                  <option value="src">SRC</option>
                </select>
              </div>

              {/* Headline Input */}
              <div>
                <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                  Headline
                </label>
                <input
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  placeholder="Brief summary of your grievance"
                  className={`w-full px-4 py-2.5 ${isDarkMode ? 'bg-[#334155] border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'} border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent`}
                />
              </div>

              {/* Description Textarea */}
              <div>
                <label className={`block text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Provide detailed information about your grievance"
                  rows={6}
                  className={`w-full px-4 py-2.5 ${isDarkMode ? 'bg-[#334155] border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'} border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A] focus:border-transparent resize-none`}
                ></textarea>
              </div>

              {/* Anonymous Toggle */}
              <div className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 ${isDarkMode ? 'bg-[#334155]' : 'bg-gray-50'} rounded-lg`}>
                <div>
                  <div className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Submit anonymously</div>
                  <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Your identity will be hidden from all parties
                  </div>
                </div>
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={anonymous}
                    onChange={(e) => setAnonymous(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div
                    onClick={() => setAnonymous(!anonymous)}
                    className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1E3A8A] cursor-pointer"
                  ></div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Upload any supporting documents, screenshots, or evidence related to your grievance.
              </p>
              <div className={`border-2 border-dashed ${isDarkMode ? 'border-gray-600 bg-[#334155]' : 'border-gray-300 bg-gray-50'} rounded-lg p-8 text-center`}>
                <Upload className={`w-12 h-12 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'} mx-auto mb-4`} />
                <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>Click to upload or drag and drop</p>
                <p className={`text-sm ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                  PDF, PNG, JPG up to 10MB
                </p>
              </div>
              {evidence.length > 0 && (
                <div className="space-y-2">
                  {evidence.map((file, idx) => (
                    <div key={idx} className={`flex items-center justify-between p-3 ${isDarkMode ? 'bg-[#334155]' : 'bg-gray-50'} rounded-lg`}>
                      <span className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{file}</span>
                      <button className="text-red-500 hover:text-red-700">Remove</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6">
              <div className={`p-4 ${isDarkMode ? 'bg-[#334155]' : 'bg-gray-50'} rounded-lg`}>
                <div className="mb-4">
                  <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Category</div>
                  <div className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'} capitalize`}>{category}</div>
                </div>
                <div className="mb-4">
                  <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Headline</div>
                  <div className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{headline}</div>
                </div>
                <div className="mb-4">
                  <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Description</div>
                  <div className={`${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{description}</div>
                </div>
                <div>
                  <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Submission Type</div>
                  <div className={`font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {anonymous ? "Anonymous" : "Identified"}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            {currentStep > 1 && (
              <button
                onClick={handlePrevStep}
                className={`flex items-center justify-center gap-2 px-6 py-3 ${isDarkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'} border-2 rounded-lg font-medium transition-colors`}
              >
                <ArrowLeft className="w-5 h-5" />
                Previous
              </button>
            )}
            <button
              className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 ${isDarkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'} border-2 rounded-lg font-medium transition-colors`}
            >
              <Save className="w-5 h-5" />
              Save Draft
            </button>
            <button
              onClick={handleNextStep}
              disabled={!canProceed()}
              className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-[#1E3A8A] hover:bg-[#1e3a8ae6] text-white rounded-lg font-medium transition-colors ${!canProceed() ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {currentStep === 3 ? "Submit Grievance" : "Next Step"}
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Previous Grievances Table */}
      <div className={`${isDarkMode ? 'bg-[#1E293B] border-gray-700' : 'bg-white border-gray-200'} rounded-xl border overflow-hidden`}>
        <div className={`p-6 border-b ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <h2 className={`text-lg sm:text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'} flex items-center gap-2`}>
            <FileText className="w-5 h-5" />
            Previous Grievances
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className={`${isDarkMode ? 'bg-[#334155] border-gray-700' : 'bg-gray-50 border-gray-200'} border-b`}>
              <tr>
                <th className={`px-4 sm:px-6 py-3 text-left text-xs font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>
                  ID
                </th>
                <th className={`px-4 sm:px-6 py-3 text-left text-xs font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>
                  Category
                </th>
                <th className={`px-4 sm:px-6 py-3 text-left text-xs font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>
                  Headline
                </th>
                <th className={`px-4 sm:px-6 py-3 text-left text-xs font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>
                  Status
                </th>
                <th className={`px-4 sm:px-6 py-3 text-left text-xs font-medium ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>
                  Date
                </th>
              </tr>
            </thead>
            <tbody className={`${isDarkMode ? 'bg-[#1E293B] divide-gray-700' : 'bg-white divide-gray-200'} divide-y`}>
              {previousGrievances.map((grievance) => (
                <tr key={grievance.id} className={`${isDarkMode ? 'hover:bg-[#334155]' : 'hover:bg-gray-50'} transition-colors`}>
                  <td className={`px-4 sm:px-6 py-4 whitespace-nowrap text-sm font-medium ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {grievance.id}
                  </td>
                  <td className={`px-4 sm:px-6 py-4 whitespace-nowrap text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {grievance.category}
                  </td>
                  <td className={`px-4 sm:px-6 py-4 text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    {grievance.headline}
                  </td>
                  <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm">
                    {getStatusBadge(grievance.status)}
                  </td>
                  <td className={`px-4 sm:px-6 py-4 whitespace-nowrap text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {new Date(grievance.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
