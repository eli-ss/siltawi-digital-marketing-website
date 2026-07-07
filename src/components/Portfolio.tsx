import { useState } from "react";
import { Folder, ArrowRight, ExternalLink, Tag, X, User } from "lucide-react";
import { PORTFOLIO_PROJECTS } from "../data";
import { PortfolioProject } from "../types";

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const filters = ["All", "Web Dev", "Marketing", "Branding", "Content", "SEO"];

  const filteredProjects = activeFilter === "All"
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter(project => project.category === activeFilter);

  return (
    <section id="portfolio" className="py-20 md:py-28 bg-brand-blue-800/10 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-teal-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-xs font-bold text-brand-teal-400 uppercase tracking-widest mb-3 font-mono">
            Proven Results
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            Our Successful Projects
          </h3>
          <p className="text-gray-400 mt-4 text-sm sm:text-base font-light">
            Browse through our portfolio of digital transformations, high-performance web systems, and creative branding revamps.
          </p>
          <div className="w-16 h-1 bg-brand-teal-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Filters bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                activeFilter === filter
                  ? "bg-brand-teal-500 text-brand-blue-900 shadow-lg shadow-brand-teal-500/20 scale-105"
                  : "bg-brand-blue-900/40 text-gray-300 hover:text-white hover:bg-brand-blue-800/60 border border-brand-blue-800"
              }`}
            >
              {filter === "All" ? "All Projects" : filter}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group bg-brand-blue-800/40 border border-brand-blue-700/60 rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl hover:border-brand-teal-500/30 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Project Image Container */}
              <div className="relative aspect-video overflow-hidden bg-brand-blue-950">
                <img
                  src={project.image}
                  alt={project.title}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-blue-950 via-transparent to-transparent opacity-90" />
                
                {/* Category Pill */}
                <span className="absolute top-4 left-4 bg-brand-blue-900/90 backdrop-blur-md text-brand-teal-400 border border-brand-teal-500/30 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  {project.category}
                </span>
              </div>

              {/* Project Details */}
              <div className="p-6 flex flex-col justify-between grow">
                <div className="space-y-3">
                  <h4 className="text-lg font-bold text-white group-hover:text-brand-teal-400 transition-colors font-display">
                    {project.title}
                  </h4>
                  <p className="text-xs text-gray-400 font-medium line-clamp-1">
                    Client: {project.client}
                  </p>
                  <p className="text-gray-300 text-xs sm:text-sm font-light leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                </div>

                {/* Project tags & Interactive Arrow */}
                <div className="pt-6 border-t border-brand-blue-800/60 mt-6 flex flex-wrap gap-2 items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 2).map((tag, i) => (
                      <span key={i} className="bg-brand-blue-900/60 text-gray-400 px-2 py-0.5 rounded text-[10px] font-mono border border-brand-blue-800">
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 2 && (
                      <span className="text-[10px] text-gray-500 self-center">+{project.tags.length - 2}</span>
                    )}
                  </div>

                  <div className="text-brand-teal-400 group-hover:translate-x-1 transition-transform duration-300 flex items-center space-x-1.5 text-xs font-bold">
                    <span>View Case</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Lightbox / Case Study Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-blue-900/90 backdrop-blur-lg transition-opacity duration-300">
          <div className="bg-brand-blue-800 border border-brand-blue-700 max-w-2xl w-full rounded-3xl overflow-hidden shadow-2xl relative">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 bg-brand-blue-900/80 hover:bg-brand-blue-900 text-gray-400 hover:text-white p-2.5 rounded-full z-10 border border-brand-blue-700/60 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image */}
            <div className="relative h-64 sm:h-72 w-full bg-brand-blue-950">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="object-cover w-full h-full"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-blue-800 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="bg-brand-teal-500 text-brand-blue-900 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  {selectedProject.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white mt-3">
                  {selectedProject.title}
                </h3>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="flex items-center space-x-2 text-gray-300">
                  <User className="w-4.5 h-4.5 text-brand-teal-400 shrink-0" />
                  <span className="font-semibold">Client:</span>
                  <span className="text-gray-400">{selectedProject.client}</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-300">
                  <Folder className="w-4.5 h-4.5 text-brand-teal-400 shrink-0" />
                  <span className="font-semibold">Service Type:</span>
                  <span className="text-gray-400">{selectedProject.category}</span>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-white text-base">Project Case Study</h4>
                <p className="text-gray-300 text-sm font-light leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-brand-blue-700">
                <h4 className="font-bold text-white text-sm flex items-center space-x-2">
                  <Tag className="w-4 h-4 text-brand-teal-400" />
                  <span>Technologies & Frameworks Used</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="bg-brand-blue-900 text-gray-300 px-3.5 py-1 rounded-full text-xs font-mono border border-brand-blue-750"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="pt-4 flex justify-end">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="bg-brand-teal-500 hover:bg-brand-teal-400 text-brand-blue-900 font-bold px-6 py-3 rounded-xl text-sm transition-colors cursor-pointer flex items-center space-x-2"
                >
                  <span>Close Case Study</span>
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
