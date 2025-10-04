import React, { useState } from "react";
import { Menu, X, ChevronDown, Search } from "lucide-react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdowns, setOpenDropdowns] = useState({});
  const [searchQuery, setSearchQuery] = useState("");

  // ...existing navigationData...
  const navigationData = [
    {
      title: "Home",
      url: "/",
      children: [],
    },
    {
      title: "About",
      url: "/about-deped",
      children: [
        {
          title: "Overview",
          url: "/about-deped/overview",
          children: [
            { title: "History", url: "/about-deped/overview/history" },
            {
              title: "Vision, Mission, Core Values, and Mandate",
              url: "/about-deped/vision-mission-core-values-and-mandate",
            },
          ],
        },
        {
          title: "Organizational Structure",
          url: "/about-deped/organizational-structure",
          children: [],
        },
        { title: "DepEd Data Privacy", url: "/about-deped/data-privacy", children: [] },
        { title: "Citizen's Charter", url: "/about-deped/citizens-charter", children: [] },
        { title: "Careers", url: "/about-deped/careers", children: [] },
        { title: "Attached Agencies", url: "/about-deped/attached-agencies", children: [] },
      ],
    },
    {
      title: "K to 12",
      url: "/k-to-12",
      children: [
        {
          title: "About",
          url: "/k-to-12/about",
          children: [
            { title: "Features", url: "/k-to-12/about/features" },
            { title: "K to 12 Basic Education Curriculum", url: "/k-to-12/about/k-to-12-basic-education-curriculum" },
            { title: "Inter-Agency Joint Committee", url: "/k-to-12/about/inter-agency-joint-committee" },
          ],
        },
        { title: "MATATAG Curriculum", url: "/matatag-curriculum", children: [] },
        {
          title: "Assessments and Examinations",
          url: "/k-to-12/assessments-examinations",
          children: [
            { title: "ALS Accreditation and Equivalency Test", url: "/k-to-12/assessments/als-accreditation" },
            { title: "Philippine Educational Placement Test", url: "/k-to-12/assessments/pept" },
            { title: "Principals' Test", url: "/k-to-12/assessments/principals-test" },
            { title: "Schools Division Superintendent's Examination", url: "/k-to-12/assessments/sds-exam" },
          ],
        },
        { title: "Strengthened SHS Program", url: "/k-to-12/strengthened-shs", children: [] },
      ],
    },
    {
      title: "Programs",
      url: "/programs",
      children: [
        {
          title: "Learner Rights and Protection Office",
          url: "/programs/learner-rights-protection",
          children: [],
        },
        {
          title: "Partnerships",
          url: "/programs/partnerships",
          children: [
            { title: "About the Office", url: "/programs/partnerships/about" },
            { title: "Programs & Projects", url: "/programs/partnerships/programs-projects" },
            { title: "Issuances", url: "/programs/partnerships/issuances" },
            { title: "News & Media", url: "/programs/partnerships/news-media" },
            { title: "Get in Touch", url: "/programs/partnerships/contact" },
          ],
        },
        {
          title: "GAS Programs",
          url: "/programs/gas-programs",
          children: [{ title: "List of Participating Schools", url: "/programs/gas-programs/participating-schools" }],
        },
        { title: "Bawat Bata Makababasa (BBM) Program", url: "/programs/bbm", children: [] },
        { title: "Adopt-a-school", url: "/programs/adopt-a-school", children: [] },
      ],
    },
    {
      title: "NEAP",
      url: "/national-educators-academy-of-the-philippines",
      children: [
        {
          title: "Home",
          url: "/national-educators-academy-of-the-philippines",
          children: [],
        },
        {
          title: "About Us",
          url: "/national-educators-academy-of-the-philippines/about",
          children: [
            { title: "Overview", url: "/neap/about/overview" },
            { title: "Organizational Structure", url: "/neap/about/organization" },
          ],
        },
        {
          title: "Issuances",
          url: "/neap/issuances",
          children: [
            { title: "NEAP DepEd Advisories", url: "/neap/issuances/advisories" },
            { title: "NEAP DepEd Memoranda", url: "/neap/issuances/memoranda" },
            { title: "NEAP DepEd Order", url: "/neap/issuances/orders" },
            {
              title: "Scholarships",
              url: "/neap/issuances/scholarships",
              children: [
                { title: "International", url: "/neap/issuances/scholarships/international" },
                { title: "Local", url: "/neap/issuances/scholarships/local" },
              ],
            },
          ],
        },
        {
          title: "NEAP PD Programs",
          url: "/neap/pd-programs",
          children: [
            { title: "NEAP Core Program", url: "/neap/pd-programs/core" },
            { title: "List of PD Program", url: "/neap/pd-programs/list" },
          ],
        },
        {
          title: "NEAP Facility",
          url: "/neap/facility",
          children: [{ title: "NEAP Reservation", url: "/neap/facility/reservation" }],
        },
      ],
    },
    {
      title: "Resources",
      url: "/resources",
      children: [
        {
          title: "Media",
          url: "/resources/media",
          children: [
            { title: "Official Statements", url: "/resources/media/official-statements" },
            { title: "Press Releases", url: "/resources/media/press-releases" },
            { title: "Public Advisories", url: "/resources/media/public-advisories" },
            { title: "Stories", url: "/resources/media/stories" },
            { title: "Videos", url: "/resources/media/videos" },
            { title: "Photo Releases", url: "/resources/media/photo-releases" },
          ],
        },
        {
          title: "Issuances",
          url: "/resources/issuances",
          children: [
            { title: "DepEd Advisories", url: "/resources/issuances/advisories" },
            { title: "DepEd Memoranda", url: "/resources/issuances/memoranda" },
            { title: "DepEd Orders", url: "/resources/issuances/orders" },
            { title: "Joint Memorandum Circular", url: "/resources/issuances/jmc" },
            { title: "Office Orders", url: "/resources/issuances/office-orders" },
          ],
        },
        { title: "DRRMS", url: "/resources/drrms", children: [] },
        { title: "DepEd TV", url: "/resources/deped-tv", children: [] },
        { title: "Publications", url: "/resources/publications", children: [] },
        { title: "Open Educational Resources", url: "/resources/oer", children: [] },
        { title: "Climate Change Education", url: "/resources/cce", children: [] },
        { title: "E-Saliksik", url: "/resources/e-saliksik", children: [] },
        {
          title: "Project Bukas",
          url: "/resources/project-bukas",
          children: [
            { title: "Machine-Ready Files", url: "/resources/project-bukas/machine-ready-files" },
            { title: "Paaralang Bukas", url: "/resources/project-bukas/paaralang-bukas" },
          ],
        },
        { title: "Others", url: "/resources/others", children: [] },
      ],
    },
    {
      title: "Procurement",
      url: "/procurement",
      children: [
        { title: "BAC Secretariat", url: "/procurement/bac-secretariat", children: [] },
        { title: "GPPB-TSO Consolidated Blacklisting Report", url: "/procurement/gppb-tso-blacklist", children: [] },
      ],
    },
    {
      title: "Contact Us",
      url: "/contact-us-2",
      children: [
        { title: "Central Office Directory", url: "/contact-us/directory" },
        { title: "Regional & Division Offices Directory", url: "/contact-us/regions-divisions" },
        { title: "Feedback", url: "/contact-us/feedback" },
        { title: "Client Satisfaction Survey", url: "/contact-us/survey" },
      ],
    },
    {
      title: "Regions",
      url: "/regions",
      children: [
        { title: "CAR", url: "/regions/car" },
        { title: "NCR", url: "/regions/ncr" },
        { title: "Region I", url: "/regions/region-i" },
        { title: "Region II", url: "/regions/region-ii" },
        { title: "Region III", url: "/regions/region-iii" },
        { title: "Region IV-A", url: "/regions/region-iv-a" },
        { title: "Region IV-B", url: "/regions/region-iv-b" },
        { title: "Region V", url: "/regions/region-v" },
        { title: "Region VI", url: "/regions/region-vi" },
        { title: "Region VII", url: "/regions/region-vii" },
        { title: "Region VIII", url: "/regions/region-viii" },
        { title: "Region IX", url: "/regions/region-ix" },
        { title: "Region X", url: "/regions/region-x" },
        { title: "Region XI", url: "/regions/region-xi" },
        { title: "Region XII", url: "/regions/region-xii" },
        { title: "BARMM", url: "/regions/barmm" },
      ],
    },
  ];

  const toggleDropdown = (itemTitle) => {
    setOpenDropdowns((prev) => ({
      ...prev,
      [itemTitle]: !prev[itemTitle],
    }));
  };

  const renderNavItem = (item, level = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isOpen = openDropdowns[item.title];

    return (
      <div key={item.title} className={`relative ${level > 0 ? "ml-4" : ""}`}>
        <div className="flex items-center">
          <a
            href={item.url}
            className="text-primary hover:text-primary/80 hover:bg-primary/5 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ease-in-out cursor-pointer flex-1 transform hover:translate-x-1"
          >
            {item.title}
          </a>
          {hasChildren && (
            <button
              onClick={() => toggleDropdown(item.title)}
              className="text-primary hover:text-primary/80 hover:bg-primary/5 p-1 rounded transition-all duration-300 ease-in-out transform hover:scale-110"
            >
              <ChevronDown
                className={`h-4 w-4 transition-all duration-300 ease-in-out ${isOpen ? "rotate-180" : "rotate-0"}`}
              />
            </button>
          )}
        </div>
        {hasChildren && isOpen && (
          <div className="mt-1 space-y-1 animate-slideDown">{item.children.map((child) => renderNavItem(child, level + 1))}</div>
        )}
      </div>
    );
  };

  return (
  <nav className="bg-white shadow-sm sticky top-0 z-50">
    <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8">
      <div className="flex justify-between items-center h-14 sm:h-16">
        <div className="flex items-center">
          <div className="text-primary font-bold text-base sm:text-lg lg:text-xl transition-all duration-300 hover:scale-105 cursor-pointer">GOVPH</div>
        </div>

        <div className="hidden lg:flex flex-1 max-w-5xl">
          <div className="ml-4 xl:ml-10 flex items-center justify-between w-full">
            <div className="flex items-baseline space-x-2 xl:space-x-6">
              {navigationData.slice(0, 6).map((item) => (
                <div key={item.title} className="relative group">
                  <a
                    href={item.url}
                    className="text-primary hover:text-primary/80 hover:bg-primary/5 px-2 xl:px-3 py-2 rounded-md text-xs xl:text-sm font-medium transition-all duration-300 ease-in-out cursor-pointer flex items-center whitespace-nowrap transform hover:scale-105 hover:-translate-y-0.5"
                  >
                    {item.title}
                    {item.children && item.children.length > 0 && (
                      <ChevronDown className="ml-1 h-3 w-3 xl:h-4 xl:w-4 transition-transform duration-300 group-hover:rotate-180" />
                    )}
                  </a>

                  {item.children && item.children.length > 0 && (
                    <div className="absolute left-0 mt-2 w-56 xl:w-64 bg-white rounded-lg shadow-xl border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-in-out transform translate-y-2 group-hover:translate-y-0 z-50">
                      <div className="py-2">
                        {item.children.map((child, index) => (
                          <a
                            key={child.title}
                            href={child.url}
                            className="block px-3 xl:px-4 py-2 text-xs xl:text-sm text-gray-700 hover:bg-primary/5 hover:text-primary hover:translate-x-1 transition-all duration-300 ease-in-out transform"
                            style={{
                              transitionDelay: `${index * 50}ms`
                            }}
                          >
                            {child.title}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            <div className="flex items-center ml-2 xl:ml-6">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-3 w-3 xl:h-4 xl:w-4 text-gray-400 transition-colors duration-300" />
                </div>
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-40 xl:w-64 pl-8 xl:pl-9 pr-3 py-1.5 xl:py-2 border border-gray-300 rounded-md text-xs xl:text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 ease-in-out hover:border-primary/50 hover:shadow-sm focus:scale-105"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:hidden flex items-center space-x-2 sm:space-x-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400 transition-colors duration-300" />
            </div>
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-32 sm:w-48 pl-9 pr-3 py-2 border border-gray-300 rounded-md text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 ease-in-out hover:border-primary/50 hover:shadow-sm"
            />
          </div>
          
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-primary hover:text-primary/80 hover:bg-primary/5 inline-flex items-center justify-center p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary transition-all duration-300 ease-in-out transform hover:scale-110"
          >
            <span className="sr-only">Open main menu</span>
            <div className="relative">
              <Menu
                className={`h-5 w-5 sm:h-6 sm:w-6 transition-all duration-300 ease-in-out ${
                  isMenuOpen ? "rotate-90 opacity-0 scale-75" : "rotate-0 opacity-100 scale-100"
                }`}
              />
              <X
                className={`h-5 w-5 sm:h-6 sm:w-6 absolute top-0 left-0 transition-all duration-300 ease-in-out ${
                  isMenuOpen ? "rotate-0 opacity-100 scale-100" : "-rotate-90 opacity-0 scale-75"
                }`}
              />
            </div>
          </button>
        </div>
      </div>
    </div>

    <div
      className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
        isMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
      }`}
    >
      <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-200 max-h-80 sm:max-h-96 overflow-y-auto">
        {navigationData.map((item, index) => (
          <div
            key={item.title}
            className={`transition-all duration-300 ease-in-out transform ${
              isMenuOpen ? "translate-x-0 opacity-100 scale-100" : "-translate-x-4 opacity-0 scale-95"
            }`}
            style={{
              transitionDelay: isMenuOpen ? `${index * 75}ms` : "0ms",
            }}
          >
            {renderNavItem(item)}
          </div>
        ))}
      </div>
    </div>
  </nav>
  );
};

export default Navbar;