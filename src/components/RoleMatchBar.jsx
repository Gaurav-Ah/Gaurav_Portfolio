import { motion, AnimatePresence } from 'motion/react';
import { BriefcaseBusiness, Sparkles } from 'lucide-react';
import { ROLE_MATCH_FILTERS } from '../data/portfolioData';
import TiltCard from './TiltCard';

export default function RoleMatchBar({ selectedRole, onSelectRole }) {
  const activeProfile =
    ROLE_MATCH_FILTERS.find((r) => r.id === selectedRole) || ROLE_MATCH_FILTERS[0];

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45 }}
      className="py-6"
      aria-label="Role Match Filter"
    >
      <TiltCard maxTilt={2} elevateOnHover={false} className="p-5 md:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-white/[0.05] border border-white/12 flex items-center justify-center text-[#F5F5F4]">
              <BriefcaseBusiness className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#F5F5F4]">Recruiter Role Match</h3>
              <p className="text-xs text-[#8A8A91]">
                Pick a role to highlight matching projects &amp; skills below
              </p>
            </div>
          </div>

          <div
            className="flex flex-wrap gap-1.5"
            role="tablist"
            aria-label="Filter portfolio by target role"
          >
            {ROLE_MATCH_FILTERS.map((role) => {
              const isActive = selectedRole === role.id;
              return (
                <button
                  key={role.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectRole(role.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors ${isActive ? 'text-[#0A0A0B] font-semibold' : 'text-[#8A8A91] hover:text-[#F5F5F4]'
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="role-match-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#ECEAE4]"
                    />
                  )}
                  <span className="relative z-10">{role.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeProfile.id}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
            className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#0A0A0B]/70 px-4 py-3 text-xs md:text-sm text-[#C4C4C8]"
          >
            <Sparkles className="w-4 h-4 text-[#F5F5F4] flex-shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <span className="text-[#F5F5F4] font-semibold">{activeProfile.label} Fit: </span>
              {activeProfile.fitSummary}
            </p>
          </motion.div>
        </AnimatePresence>
      </TiltCard>
    </motion.section>
  );
}
