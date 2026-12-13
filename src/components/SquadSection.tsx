import React, { useState, useMemo, useEffect } from 'react';
import { Player, CoachStaffMember, Match } from '../types/football';
import { ArrowUpRight, Award, CheckCircle2, Shield } from 'lucide-react';
import { ClubCrest } from './ClubCrest';
import { PlayerShowcase } from './PlayerShowcase';

interface SquadSectionProps {
  players: Player[];
  coachingStaff: CoachStaffMember[];
  matches: Match[];
  onSelectPlayer: (player: Player) => void;
}

type PositionFilter = 'ALL' | 'Goalkeeper' | 'Defender' | 'Midfielder' | 'Forward';

const POSITION_SECTIONS: {
  key: 'Goalkeeper' | 'Defender' | 'Midfielder' | 'Forward';
  title: string;
  subtitle: string;
}[] = [
  { key: 'Goalkeeper', title: 'Goalkeepers', subtitle: 'Shot Stoppers & Box Command' },
  { key: 'Defender', title: 'Defenders', subtitle: 'Back Three & Wing-Backs' },
  { key: 'Midfielder', title: 'Midfielders', subtitle: 'Engine Room & Flank Creators' },
  { key: 'Forward', title: 'Forwards', subtitle: 'Strikers & Attacking Threats' },
];

export const SquadSection: React.FC<SquadSectionProps> = ({
  players,
  coachingStaff,
  matches,
  onSelectPlayer,
}) => {
  const [showcaseTab, setShowcaseTab] = useState<'players' | 'management'>('players');
  const [posFilter, setPosFilter] = useState<PositionFilter>('ALL');
  const [viewMode, setViewMode] = useState<'carousel' | 'dossier'>('carousel');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [selectedCoach, setSelectedCoach] = useState<CoachStaffMember | null>(null);
  const [showFullRosterGrid, setShowFullRosterGrid] = useState<boolean>(true);

  const filteredPlayers = useMemo(() => {
    if (posFilter === 'ALL') return players;
    return players.filter((p) => p.roleGroup === posFilter);
  }, [players, posFilter]);

  useEffect(() => {
    setActiveIndex(0);
  }, [posFilter, showcaseTab]);

  const activePlayer = filteredPlayers[activeIndex] || players[0];

  const visibleRosterSections =
    posFilter === 'ALL'
      ? POSITION_SECTIONS
      : POSITION_SECTIONS.filter((sec) => sec.key === posFilter);

  const headCoach = coachingStaff.find((c) => c.isHeadCoach) || coachingStaff[0];
  const otherStaff = coachingStaff.filter((c) => !c.isHeadCoach);

  return (
    <section
      id="squad"
      className="py-14 sm:py-20 bg-[#0A0A0D] bg-dot-matrix text-white border-b border-[#D4AF37]/20 relative overflow-hidden"
    >
      {/* Atmospheric Black & Gold Radial Backlight */}
      <div
        className="pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 w-[720px] h-[460px] rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.4) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Reference Top Filter Bar: [PLAYERS | MANAGEMENT] — [ALL | GOALKEEPERS | DEFENDERS | MIDFIELDERS | FORWARDS] */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-white/10">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#15151B] border border-white/10">
              <button
                onClick={() => setShowcaseTab('players')}
                className={`px-5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all whitespace-nowrap shrink-0 ${
                  showcaseTab === 'players'
                    ? 'bg-[#D4AF37] text-[#09090B] shadow-sm'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                Players
              </button>
              <button
                onClick={() => setShowcaseTab('management')}
                className={`px-5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all whitespace-nowrap shrink-0 ${
                  showcaseTab === 'management'
                    ? 'bg-[#D4AF37] text-[#09090B] shadow-sm'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                Management
              </button>
            </div>

          </div>

          {showcaseTab === 'players' && (
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#15151B] rounded-full border border-white/10 self-start lg:self-auto">
              {(
                [
                  { id: 'ALL', label: 'All' },
                  { id: 'Goalkeeper', label: 'Goalkeepers' },
                  { id: 'Defender', label: 'Defenders' },
                  { id: 'Midfielder', label: 'Midfielders' },
                  { id: 'Forward', label: 'Forwards' },
                ] as { id: PositionFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setPosFilter(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 ${
                    posFilter === tab.id
                      ? 'bg-white text-[#09090B] shadow-sm'
                      : 'text-neutral-300 hover:text-[#F5C542]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* SHOWCASE AREA: PLAYERS MODE */}
        {showcaseTab === 'players' ? (
          <PlayerShowcase
            players={filteredPlayers}
            matches={matches}
            activeIndex={activeIndex}
            onIndexChange={setActiveIndex}
            mode={viewMode === 'dossier' ? 'detail' : 'browse'}
            onModeChange={(m) => setViewMode(m === 'detail' ? 'dossier' : 'carousel')}
            onOpenCard={onSelectPlayer}
          />
        ) : (
          /* SHOWCASE AREA: MANAGEMENT MODE (Coaching Staff Highlighted) */
          <div className="pt-8 pb-6 space-y-8">
            {headCoach && (
              <div
                onClick={() => setSelectedCoach(headCoach)}
                className="group cursor-pointer rounded-2xl overflow-hidden bg-[#131319] border border-[#D4AF37]/40 shadow-2xl grid grid-cols-1 md:grid-cols-12"
              >
                <div className="md:col-span-4 relative min-h-[280px] sm:min-h-[340px] bg-[#1A1A22] overflow-hidden">
                  <img
                    src={headCoach.image}
                    alt={`${headCoach.name} - ${headCoach.role}`}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${
                      headCoach.isPlaceholderPhoto ? 'object-center' : 'object-top'
                    } group-hover:scale-105 transition-transform duration-500`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#131319] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#131319]" />
                </div>

                <div className="md:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-xs font-bold uppercase tracking-widest text-[#F5C542] flex items-center gap-1.5">
                        <Award className="w-4 h-4" />
                        Head Coach / Manager · First Team Boss
                      </div>
                      <span className="text-xs font-semibold text-neutral-400">
                        Appointed {headCoach.joinedYear}
                      </span>
                    </div>

                    <h3 className="font-athletic text-4xl sm:text-5xl font-black uppercase tracking-tight text-white group-hover:text-[#F5C542] transition-colors leading-none">
                      {headCoach.name}
                    </h3>

                    <p className="text-sm text-neutral-300 leading-relaxed max-w-2xl">
                      {headCoach.bio}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/10">
                    <div className="flex flex-wrap gap-4 text-xs text-neutral-300">
                      {headCoach.focusAreas.map((area) => (
                        <span key={area} className="inline-flex items-center gap-1.5 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                          {area}
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#D4AF37] group-hover:bg-[#F5C542] text-[#09090B] text-xs font-bold uppercase tracking-wider rounded-md transition-colors shrink-0 self-start sm:self-auto">
                      Manager Dossier
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherStaff.map((staff) => (
                <div
                  key={staff.id}
                  onClick={() => setSelectedCoach(staff)}
                  className="group cursor-pointer bg-[#131318] rounded-xl border border-white/10 hover:border-[#D4AF37]/50 overflow-hidden transition-all duration-300 hover:-translate-y-1 shadow-lg flex flex-col justify-between"
                >
                  <div className="relative aspect-[4/5] bg-[#1A1A22] overflow-hidden">
                    <img
                      src={staff.image}
                      alt={staff.name}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${
                        staff.isPlaceholderPhoto ? 'object-center' : 'object-top'
                      } group-hover:scale-105 transition-transform duration-500`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/30 to-transparent" />

                    <div className="absolute bottom-3 left-4 right-4 z-10">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#F5C542]">
                        {staff.role}
                      </div>
                      <h4 className="font-athletic text-2xl font-black uppercase tracking-tight text-white group-hover:text-[#F5C542] transition-colors leading-tight">
                        {staff.name}
                      </h4>
                    </div>
                  </div>

                  <div className="p-4 bg-[#17171E] border-t border-white/10 flex items-center justify-between text-xs">
                    <span className="text-neutral-300 font-medium line-clamp-1">
                      {staff.focusAreas[0]}
                    </span>
                    <span className="inline-flex items-center gap-0.5 text-[11px] font-bold uppercase text-[#F5C542] shrink-0 ml-2">
                      Role Info
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Separated Position Groups Directory & Bottom Head Coach Highlight */}
        {showcaseTab === 'players' && (
          <div className="mt-10 pt-8 border-t border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-widest text-[#F5C542]">
                  Complete Squad Directory · Click Any Player to Inspect
                </div>
                <h3 className="font-athletic text-2xl sm:text-3xl font-black uppercase text-white mt-0.5">
                  Position Breakdown ({filteredPlayers.length} Players)
                </h3>
              </div>

              <button
                onClick={() => setShowFullRosterGrid(!showFullRosterGrid)}
                className="px-4 py-2 rounded-md bg-[#17171F] hover:bg-[#1F1F29] border border-[#D4AF37]/30 text-xs font-bold uppercase tracking-wider text-[#F5C542] self-start sm:self-auto"
              >
                {showFullRosterGrid ? 'Collapse Position Grid' : 'Show Position Grid'}
              </button>
            </div>

            {showFullRosterGrid && (
              <div className="space-y-10">
                {visibleRosterSections.map((section) => {
                  const groupPlayers = players.filter((p) => p.roleGroup === section.key);
                  if (groupPlayers.length === 0) return null;

                  return (
                    <div key={section.key}>
                      <div className="flex items-end justify-between pb-3 border-b border-white/10 mb-5">
                        <div>
                          <h4 className="font-athletic text-2xl font-black uppercase tracking-tight text-white">
                            {section.title}
                          </h4>
                          <p className="text-xs text-neutral-400 mt-0.5">{section.subtitle}</p>
                        </div>
                        <span className="font-athletic text-xs font-bold uppercase tracking-wider text-[#F5C542] tabular-nums">
                          {groupPlayers.length} {groupPlayers.length === 1 ? 'Player' : 'Players'}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                        {groupPlayers.map((player) => {
                          const isActive = activePlayer.id === player.id;
                          return (
                            <div
                              key={player.id}
                              onClick={() => {
                                const idxInFilter = filteredPlayers.findIndex((fp) => fp.id === player.id);
                                if (idxInFilter >= 0) setActiveIndex(idxInFilter);
                                setViewMode('dossier');
                                document.getElementById('squad')?.scrollIntoView({ behavior: 'smooth' });
                              }}
                              className={`group cursor-pointer rounded-xl overflow-hidden bg-[#131318] border transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between ${
                                isActive
                                  ? 'border-[#F5C542] shadow-[0_0_24px_rgba(212,175,55,0.2)]'
                                  : 'border-white/10 hover:border-[#D4AF37]/60'
                              }`}
                            >
                              <div className="relative aspect-[4/5] bg-[#1A1A22] overflow-hidden">
                                <img
                                  src={player.image}
                                  alt={player.fullName}
                                  referrerPolicy="no-referrer"
                                  className={`w-full h-full object-cover ${
                                    player.isPlaceholderPhoto ? 'object-center' : 'object-top'
                                  } group-hover:scale-105 transition-transform duration-500`}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/25 to-transparent" />

                                <span className="absolute top-3 left-3 font-athletic text-3xl font-black text-[#F5C542] drop-shadow tabular-nums">
                                  #{player.number}
                                </span>

                                <div className="absolute bottom-3 left-4 right-4 z-10">
                                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#F5C542]">
                                    {player.position}
                                  </div>
                                  <h5 className="font-athletic text-xl font-black uppercase tracking-tight text-white group-hover:text-[#F5C542] transition-colors leading-tight">
                                    {player.name}
                                  </h5>
                                </div>
                              </div>

                              <div className="p-3.5 bg-[#17171E] border-t border-white/10 flex items-center justify-between text-xs">
                                <span className="text-neutral-300 tabular-nums">
                                  {player.dob ? player.dob : player.bestFoot ? `${player.bestFoot} Foot` : 'First Team'}
                                </span>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onSelectPlayer(player);
                                  }}
                                  className="inline-flex items-center gap-0.5 text-[11px] font-bold uppercase text-[#F5C542] hover:underline"
                                >
                                  Dossier
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}

                {/* Bottom of Squad: Highlighted Head Coach Lotuence Dube & Staff Callout */}
                {headCoach && (
                  <div className="pt-6 border-t border-white/10">
                    <div
                      onClick={() => setSelectedCoach(headCoach)}
                      className="cursor-pointer rounded-xl bg-[#131318] border border-[#D4AF37]/35 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#F5C542] transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={headCoach.image}
                          alt={headCoach.name}
                          referrerPolicy="no-referrer"
                          className="w-16 h-16 rounded-full object-cover object-top border-2 border-[#D4AF37] shrink-0"
                        />
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-widest text-[#F5C542]">
                            Head Coach / Manager · Bottom of Squad Technical Boss
                          </div>
                          <div className="font-athletic text-2xl font-black uppercase text-white">
                            {headCoach.name}
                          </div>
                          <div className="text-xs text-neutral-400">
                            With Assistant Coach Victory Tawanda Sigauke &amp; Technical Manager Mduduzi Mashanda
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowcaseTab('management');
                          document.getElementById('squad')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="px-4 py-2 rounded-md bg-[#D4AF37] hover:bg-[#F5C542] text-[#09090B] text-xs font-bold uppercase tracking-wider shrink-0 self-start sm:self-auto"
                      >
                        View Coaching Staff
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Coaching Staff Dossier Modal */}
      {selectedCoach && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl bg-[#131318] border border-[#D4AF37]/40 rounded-2xl shadow-2xl overflow-hidden my-auto text-white">
            <div className="flex items-center justify-between p-4 px-6 bg-[#D4AF37] text-[#09090B]">
              <div className="flex items-center gap-3">
                <ClubCrest size={28} />
                <span className="font-athletic text-sm uppercase tracking-wider font-black">
                  {selectedCoach.isHeadCoach ? 'Head Coach / Manager Dossier' : `${selectedCoach.category} Staff Profile`}
                </span>
              </div>
              <button
                onClick={() => setSelectedCoach(null)}
                className="p-1.5 text-[#09090B]/80 hover:text-[#09090B] hover:bg-black/10 rounded-lg transition-colors font-bold"
                aria-label="Close staff profile"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 p-6">
              <div className="sm:col-span-5 relative rounded-xl overflow-hidden bg-[#1A1A22] min-h-[260px] flex flex-col justify-end shadow-md border border-white/10">
                <img
                  src={selectedCoach.image}
                  alt={selectedCoach.name}
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 w-full h-full object-cover ${
                    selectedCoach.isPlaceholderPhoto ? 'object-center' : 'object-top'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/25 to-transparent" />
                <div className="relative z-10 p-4">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#F5C542]">
                    {selectedCoach.category}
                  </div>
                  <div className="font-athletic text-2xl font-black uppercase text-white mt-0.5">
                    {selectedCoach.name}
                  </div>
                </div>
              </div>

              <div className="sm:col-span-7 space-y-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F5C542]">
                    <Shield className="w-3.5 h-3.5" />
                    <span>{selectedCoach.role}</span>
                  </div>
                  <h3 className="font-athletic text-3xl font-black uppercase text-white mt-1">
                    {selectedCoach.name}
                  </h3>
                  <p className="text-sm text-neutral-300 leading-relaxed mt-2">
                    {selectedCoach.bio}
                  </p>
                </div>

                <div className="bg-[#0B0B0F] p-4 rounded-xl border border-white/10 space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                    Key Departmental Responsibilities
                  </div>
                  <div className="space-y-1.5">
                    {selectedCoach.focusAreas.map((area) => (
                      <div key={area} className="flex items-center gap-2 text-xs font-semibold text-neutral-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                        <span>{area}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
