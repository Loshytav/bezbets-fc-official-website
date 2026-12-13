import React, { useState } from 'react';
import { X, Ticket, QrCode, CheckCircle2, Calendar, Clock } from 'lucide-react';
import { Match } from '../types/football';
import { ClubCrest } from './ClubCrest';

interface TicketsModalProps {
  isOpen: boolean;
  onClose: () => void;
  match: Match | null;
}

export const TicketsModal: React.FC<TicketsModalProps> = ({ isOpen, onClose, match }) => {
  const [selectedStand, setSelectedStand] = useState<'kop' | 'main' | 'east' | 'vip'>('kop');
  const [quantity, setQuantity] = useState(2);
  const [bookedPass, setBookedPass] = useState<any | null>(null);

  if (!isOpen || !match) return null;

  const stands = {
    kop: { name: 'Black & Gold Supporter Terrace', price: 10, gate: 'Gate A', block: 'Section 101' },
    main: { name: 'Main Stand Touchline', price: 20, gate: 'Gate B', block: 'Section 204' },
    east: { name: 'East Wing Family Zone', price: 15, gate: 'Gate C', block: 'Section 112' },
    vip: { name: 'BEZBETS Sponsor Lounge & Hospitality', price: 45, gate: 'VIP Desk', block: 'Club Lounge' },
  };

  const totalPrice = stands[selectedStand].price * quantity;

  const handleConfirmBooking = () => {
    setBookedPass({
      ticketId: `BFC-${Math.floor(100000 + Math.random() * 900000)}`,
      stand: stands[selectedStand].name,
      gate: stands[selectedStand].gate,
      match: match.opponent,
      date: match.date,
      time: match.time,
      total: totalPrice,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl bg-[#131318] border border-[#D4AF37]/40 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col text-white">
        <div className="p-4 px-6 bg-[#D4AF37] text-[#09090B] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <ClubCrest size={28} />
            <span className="font-athletic text-xs uppercase tracking-wider font-black">
              Matchday Pass &amp; Tickets
            </span>
          </div>
          <button
            onClick={() => {
              setBookedPass(null);
              onClose();
            }}
            className="p-1.5 text-[#09090B]/80 hover:text-[#09090B] rounded-lg transition-colors"
            aria-label="Close booking modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 sm:p-8 flex-1 space-y-6">
          {!bookedPass ? (
            <>
              <div className="bg-[#0B0B0F] p-4 rounded-xl border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-[11px] font-bold text-[#F5C542] uppercase tracking-wider">
                    {match.competition} · {match.round}
                  </div>
                  <h3 className="font-athletic text-2xl font-black uppercase text-white mt-0.5">
                    Bezbets FC vs {match.opponent}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-neutral-400 mt-1">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                      {match.date}
                    </span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                      {match.time}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-3">
                  1. Select Seating Section
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(Object.keys(stands) as (keyof typeof stands)[]).map((key) => {
                    const st = stands[key];
                    return (
                      <div
                        key={key}
                        onClick={() => setSelectedStand(key)}
                        className={`cursor-pointer p-4 rounded-xl border transition-all ${
                          selectedStand === key
                            ? 'bg-[#D4AF37]/10 border-[#D4AF37] shadow-sm'
                            : 'bg-[#0B0B0F] border-white/10 hover:border-white/30'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <span className="font-athletic font-bold text-base uppercase text-white leading-tight">
                            {st.name}
                          </span>
                          <span className="font-athletic font-black text-xl text-[#F5C542] tabular-nums shrink-0 ml-2">
                            ${st.price}
                          </span>
                        </div>
                        <div className="text-xs text-neutral-400 mt-2 flex justify-between">
                          <span>{st.block}</span>
                          <span className="font-semibold text-neutral-200">{st.gate}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                  2. Number of Tickets
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      onClick={() => setQuantity(num)}
                      className={`w-11 h-11 rounded-lg font-athletic font-bold text-base transition-colors ${
                        quantity === num
                          ? 'bg-[#D4AF37] text-[#09090B]'
                          : 'bg-[#0B0B0F] border border-white/15 text-neutral-300'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-neutral-400 uppercase font-bold">Total Order</div>
                  <div className="font-athletic text-3xl font-black text-white tabular-nums">
                    ${totalPrice.toFixed(2)}
                  </div>
                </div>

                <button
                  onClick={handleConfirmBooking}
                  className="px-6 py-3.5 bg-[#D4AF37] hover:bg-[#F5C542] text-[#09090B] font-black text-xs uppercase tracking-wider rounded-lg transition-colors flex items-center gap-2 shadow-md"
                >
                  <Ticket className="w-4 h-4" />
                  Generate Matchday Pass
                </button>
              </div>
            </>
          ) : (
            <div className="space-y-6 text-center py-2">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Booking Confirmed
                </span>
                <h3 className="font-athletic text-3xl font-black uppercase text-white mt-1">
                  Digital Match Pass Ready
                </h3>
              </div>

              <div className="max-w-md mx-auto bg-[#0B0B0F] text-white rounded-2xl border-2 border-[#D4AF37] overflow-hidden text-left shadow-xl">
                <div className="p-5 bg-[#D4AF37] text-[#09090B] flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <ClubCrest size={32} />
                    <div>
                      <div className="font-athletic font-black uppercase text-lg leading-tight">
                        Bezbets FC Match Pass
                      </div>
                      <div className="text-[10px] font-bold">{bookedPass.ticketId}</div>
                    </div>
                  </div>
                  <div className="font-athletic font-black text-lg">${bookedPass.total}</div>
                </div>

                <div className="p-6 space-y-4 text-xs">
                  <div>
                    <div className="font-athletic text-xl font-bold uppercase text-white">
                      Bezbets FC vs {bookedPass.match}
                    </div>
                    <div className="text-neutral-400 mt-0.5">{bookedPass.date} · {bookedPass.time}</div>
                  </div>

                  <div className="pt-3 flex flex-col items-center justify-center border-t border-dashed border-white/20">
                    <div className="p-3 bg-white rounded-xl">
                      <QrCode className="w-24 h-24 text-[#09090B]" />
                    </div>
                    <span className="text-[11px] text-neutral-400 font-mono mt-2 uppercase tracking-widest">
                      {bookedPass.ticketId} · {bookedPass.gate}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setBookedPass(null)}
                className="px-6 py-2.5 bg-[#1B1B24] hover:bg-white/10 text-white rounded-md text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Book Another Match
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
