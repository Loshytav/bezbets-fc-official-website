import React from 'react';
import { Trophy } from 'lucide-react';
import { LeagueRow } from '../types/football';
import { ClubCrest } from './ClubCrest';

interface LeagueTableSectionProps {
  table: LeagueRow[];
}

export const LeagueTableSection: React.FC<LeagueTableSectionProps> = ({ table }) => {
  return (
    <section id="tables" className="py-16 bg-[#09090B] border-t border-b border-[#D4AF37]/15 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F5C542]">
              <Trophy className="w-4 h-4" />
              <span>Bezbets Premier Shield · 2026 Standings</span>
            </div>
            <h2 className="font-athletic text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white mt-1">
              League Table
            </h2>
          </div>
          <div className="text-xs font-medium text-neutral-400">
            Updated Ahead of 13 Dec 2026 (Dental FC Away) · Sponsored by BEZBETS
          </div>
        </div>

        <div className="mt-8 overflow-x-auto rounded-xl border border-[#D4AF37]/25 bg-[#121217] shadow-xl">
          <table className="w-full text-left text-xs sm:text-sm font-sans">
            <thead>
              <tr className="bg-[#0B0B0F] text-[#F5C542] text-[11px] font-bold uppercase tracking-wider border-b border-white/10">
                <th className="py-3.5 px-4 w-12 text-center">Pos</th>
                <th className="py-3.5 px-4">Club</th>
                <th className="py-3.5 px-3 text-center">Pl</th>
                <th className="py-3.5 px-3 text-center">W</th>
                <th className="py-3.5 px-3 text-center">D</th>
                <th className="py-3.5 px-3 text-center">L</th>
                <th className="py-3.5 px-3 text-center hidden md:table-cell">GF</th>
                <th className="py-3.5 px-3 text-center hidden md:table-cell">GA</th>
                <th className="py-3.5 px-3 text-center">GD</th>
                <th className="py-3.5 px-4 text-center">PTS</th>
                <th className="py-3.5 px-4 text-center hidden sm:table-cell">Form</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {table.map((row) => (
                <tr
                  key={row.club}
                  className={`transition-colors ${
                    row.isCurrentClub
                      ? 'bg-[#D4AF37]/12 hover:bg-[#D4AF37]/18 font-semibold text-white'
                      : 'hover:bg-white/5 text-neutral-300'
                  }`}
                >
                  <td className="py-3.5 px-4 text-center">
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 rounded font-athletic font-black text-sm tabular-nums ${
                        row.isCurrentClub
                          ? 'bg-[#D4AF37] text-[#09090B]'
                          : 'text-neutral-400'
                      }`}
                    >
                      {row.position}
                    </span>
                  </td>

                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      {row.isCurrentClub ? (
                        <ClubCrest size={26} />
                      ) : (
                        <span className="w-6 h-6 rounded-full bg-[#1C1C24] border border-white/10 flex items-center justify-center text-xs">
                          ⚽
                        </span>
                      )}
                      <span className="font-athletic font-bold text-base uppercase tracking-tight text-white">
                        {row.club}
                      </span>
                      {row.isCurrentClub && (
                        <span className="text-[10px] text-[#F5C542] font-athletic font-bold uppercase tracking-wider">
                          · 1st Place
                        </span>
                      )}
                    </div>
                  </td>

                  <td className="py-3.5 px-3 text-center tabular-nums">{row.played}</td>
                  <td className="py-3.5 px-3 text-center tabular-nums">{row.won}</td>
                  <td className="py-3.5 px-3 text-center tabular-nums">{row.drawn}</td>
                  <td className="py-3.5 px-3 text-center tabular-nums">{row.lost}</td>
                  <td className="py-3.5 px-3 text-center tabular-nums hidden md:table-cell">{row.gf}</td>
                  <td className="py-3.5 px-3 text-center tabular-nums hidden md:table-cell">{row.ga}</td>
                  <td className="py-3.5 px-3 text-center tabular-nums font-bold text-[#F5C542]">
                    {row.gd >= 0 ? `+${row.gd}` : row.gd}
                  </td>
                  <td className="py-3.5 px-4 text-center tabular-nums font-athletic font-black text-lg text-white">
                    {row.points}
                  </td>
                  <td className="py-3.5 px-4 hidden sm:table-cell">
                    <div className="flex items-center justify-center gap-1">
                      {row.form.map((res, i) => (
                        <span
                          key={i}
                          className={`w-5 h-5 rounded flex items-center justify-center font-athletic font-bold text-[11px] ${
                            res === 'W'
                              ? 'bg-emerald-600 text-white'
                              : res === 'D'
                              ? 'bg-[#D4AF37] text-[#09090B]'
                              : 'bg-rose-600 text-white'
                          }`}
                        >
                          {res}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
