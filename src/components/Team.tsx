import { useState } from "react";
import { Linkedin, Twitter, Mail, Award, X, Sparkles } from "lucide-react";
import { TEAM_MEMBERS, COMPANY_LOCATION } from "../data";
import { TeamMember } from "../types";

export default function Team() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  return (
    <section id="team" className="py-20 md:py-28 bg-brand-blue-900 relative overflow-hidden">
      {/* Abstract vector backgrounds */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-brand-blue-700/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-brand-teal-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold text-brand-teal-400 uppercase tracking-widest mb-3 font-mono">
            Meet the Specialists
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
            Our Talented Digital Core
          </h3>
          <p className="text-gray-400 mt-4 text-sm sm:text-base font-light">
            We are a highly integrated group of marketing architects, web developers, content strategists, and analytics decoders based in Addis Ababa.
          </p>
          <div className="w-16 h-1 bg-brand-teal-500 mx-auto mt-4 rounded-full" />
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.id}
              onClick={() => setSelectedMember(member)}
              className="group bg-brand-blue-800/40 border border-brand-blue-700/60 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:border-brand-teal-500/30 transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-brand-blue-950">
                <img
                  src={member.image}
                  alt={member.name}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                
                {/* Visual Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-blue-950 via-transparent to-transparent opacity-80" />

                {/* Social media overlays (quick access) */}
                <div 
                  className="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
                  onClick={(e) => e.stopPropagation()} // prevent triggering detail modal
                >
                  <span className="text-xs text-brand-teal-400 font-bold tracking-wider uppercase bg-brand-blue-900/90 backdrop-blur-md px-3 py-1 rounded-full border border-brand-teal-500/20">
                    {member.role.split(" & ")[0]}
                  </span>

                  <div className="flex items-center space-x-2">
                    {member.socials.linkedin && (
                      <a
                        href={member.socials.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-brand-blue-900/90 text-gray-300 hover:text-brand-teal-400 p-2 rounded-full border border-brand-blue-700 backdrop-blur-sm transition-colors"
                        aria-label={`${member.name}'s LinkedIn profile`}
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                    )}
                    {member.socials.twitter && (
                      <a
                        href={member.socials.twitter}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-brand-blue-900/90 text-gray-300 hover:text-brand-teal-400 p-2 rounded-full border border-brand-blue-700 backdrop-blur-sm transition-colors"
                        aria-label={`${member.name}'s Twitter profile`}
                      >
                        <Twitter className="w-4 h-4" />
                      </a>
                    )}
                    {member.socials.email && (
                      <a
                        href={`mailto:${member.socials.email}`}
                        className="bg-brand-blue-900/90 text-gray-300 hover:text-brand-teal-400 p-2 rounded-full border border-brand-blue-700 backdrop-blur-sm transition-colors"
                        aria-label={`Email ${member.name}`}
                      >
                        <Mail className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Text Area */}
              <div className="p-6 text-left">
                <h4 className="text-xl font-bold text-white group-hover:text-brand-teal-400 transition-colors font-display">
                  {member.name}
                </h4>
                <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mt-1">
                  {member.role}
                </p>
                <p className="text-gray-300 text-xs sm:text-sm font-light mt-4 line-clamp-2 leading-relaxed">
                  {member.bio}
                </p>

                <div className="mt-4 pt-4 border-t border-brand-blue-800/60 flex justify-between items-center text-xs text-brand-teal-400 font-bold group-hover:text-brand-teal-300">
                  <span>Read Full Bio</span>
                  <Award className="w-4.5 h-4.5" />
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Specialist Bio Modal */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-blue-900/95 backdrop-blur-md">
          <div className="bg-brand-blue-800 border border-brand-blue-700 max-w-lg w-full rounded-3xl overflow-hidden shadow-2xl relative">
            
            <button
              onClick={() => setSelectedMember(null)}
              className="absolute top-4 right-4 bg-brand-blue-900/80 hover:bg-brand-blue-900 text-gray-400 hover:text-white p-2.5 rounded-full z-10 border border-brand-blue-700/60 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 sm:p-8 space-y-6">
              
              <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
                {/* Profile Image */}
                <div className="w-24 h-24 rounded-full overflow-hidden bg-brand-blue-900 border-2 border-brand-teal-500 shrink-0">
                  <img
                    src={selectedMember.image}
                    alt={selectedMember.name}
                    className="object-cover w-full h-full"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Role Titles */}
                <div className="text-center sm:text-left space-y-1">
                  <h3 className="text-2xl font-display font-extrabold text-white">
                    {selectedMember.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-teal-400 font-bold tracking-wider uppercase">
                    {selectedMember.role}
                  </p>
                  <p className="text-xs text-gray-400 font-medium flex items-center justify-center sm:justify-start space-x-1.5 pt-1">
                    <Sparkles className="w-3.5 h-3.5 text-brand-teal-500" />
                    <span>Based in {COMPANY_LOCATION.split(",")[0]}</span>
                  </p>
                </div>
              </div>

              {/* Bio block */}
              <div className="space-y-2 text-left pt-4 border-t border-brand-blue-700">
                <h4 className="font-bold text-white text-sm">Professional Background</h4>
                <p className="text-gray-300 text-sm font-light leading-relaxed">
                  {selectedMember.bio}
                </p>
              </div>

              {/* Social Channels inside Modal */}
              <div className="flex justify-between items-center pt-4 border-t border-brand-blue-700">
                <span className="text-xs text-gray-400">Connect with {selectedMember.name.split(" ")[0]}</span>
                <div className="flex items-center space-x-3">
                  {selectedMember.socials.linkedin && (
                    <a
                      href={selectedMember.socials.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-brand-blue-900 text-gray-300 hover:text-brand-teal-400 p-2.5 rounded-full border border-brand-blue-700 transition-colors"
                      aria-label={`${selectedMember.name}'s LinkedIn`}
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                  )}
                  {selectedMember.socials.twitter && (
                    <a
                      href={selectedMember.socials.twitter}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-brand-blue-900 text-gray-300 hover:text-brand-teal-400 p-2.5 rounded-full border border-brand-blue-700 transition-colors"
                      aria-label={`${selectedMember.name}'s Twitter`}
                    >
                      <Twitter className="w-5 h-5" />
                    </a>
                  )}
                  {selectedMember.socials.email && (
                    <a
                      href={`mailto:${selectedMember.socials.email}`}
                      className="bg-brand-blue-900 text-gray-300 hover:text-brand-teal-400 p-2.5 rounded-full border border-brand-blue-700 transition-colors"
                      aria-label={`Email ${selectedMember.name}`}
                    >
                      <Mail className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
}
