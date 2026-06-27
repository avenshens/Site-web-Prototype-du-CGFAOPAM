/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TrendingUp, Users, DollarSign, Award, ChevronRight, BarChart3, PieChart, Landmark } from 'lucide-react';
import { statsData } from '../data';

export default function Stats() {
  const { globalIndicators, yearlyProgress, distributionByPartner, regionalImpact } = statsData;
  const [hoveredYear, setHoveredYear] = useState<number | null>(null);

  // Line chart coordinates calculator (for 5 points in yearlyProgress)
  // Box dimensions: 500x200
  const chartWidth = 500;
  const chartHeight = 150;
  const paddingLeft = 60;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 30;

  const pointsCount = yearlyProgress.length;
  const maxBeneficiaries = 250000;

  const getCoordinates = (index: number, value: number) => {
    const x = paddingLeft + (index * (chartWidth - paddingLeft - paddingRight)) / (pointsCount - 1);
    const y = chartHeight - paddingBottom - (value / maxBeneficiaries) * (chartHeight - paddingTop - paddingBottom);
    return { x, y };
  };

  // Build SVG path
  let pathD = '';
  let areaD = `M ${paddingLeft} ${chartHeight - paddingBottom} `;
  
  yearlyProgress.forEach((item, index) => {
    const { x, y } = getCoordinates(index, item.beneficiaries);
    if (index === 0) {
      pathD += `M ${x} ${y} `;
    } else {
      pathD += `L ${x} ${y} `;
    }
    areaD += `L ${x} ${y} `;
  });

  areaD += `L ${getCoordinates(pointsCount - 1, 0).x} ${chartHeight - paddingBottom} Z`;

  return (
    <div className="space-y-10 animate-in fade-in duration-500" id="screen-stats">
      {/* Page Header */}
      <div className="bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-md border border-blue-900/40">
        <div className="absolute right-0 bottom-0 w-48 h-48 bg-amber-400/5 blur-2xl rounded-full" />
        <div className="max-w-3xl space-y-4">
          <h1 className="text-3xl md:text-4xl font-black tracking-tight font-sans">
            Statistiques & Impact Réel
          </h1>
          <p className="text-blue-100 text-sm md:text-base leading-relaxed">
            Consultez les résultats consolidés de nos campagnes conjointes. La transparence des données et l'évaluation continue de l'impact sont au cœur du mandat du CGFAOPAM.
          </p>
        </div>
      </div>

      {/* Global Indicators Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="stats-indicators-grid">
        {globalIndicators.map((indicator, idx) => (
          <div 
            key={idx} 
            className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-150 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider">
                {indicator.label}
              </span>
              <div className={`p-2 rounded-lg ${
                idx === 0 ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400' :
                idx === 1 ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400' :
                idx === 2 ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400' : 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400'
              }`}>
                {idx === 0 ? <Users size="16" /> :
                 idx === 1 ? <DollarSign size="16" /> :
                 idx === 2 ? <Award size="16" /> : <TrendingUp size="16" />}
              </div>
            </div>
            
            <div>
              <span className="text-3xl font-black text-slate-800 dark:text-slate-100 font-sans">
                {indicator.value}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 block mt-1">
                {indicator.unit}
              </span>
            </div>

            <div className="border-t border-slate-100 dark:border-slate-800 pt-3 text-[10px] text-blue-700 dark:text-blue-400 font-bold flex items-center gap-1 font-mono">
              <TrendingUp size="12" /> {indicator.trend}
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Charts Dashboard Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* SVG Line Chart: Yearly Beneficiaries Progress */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-150 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <h3 className="font-extrabold text-slate-800 dark:text-slate-100 text-sm md:text-base font-sans flex items-center gap-2">
                <BarChart3 size="16" className="text-blue-700" /> Progression Annuelle des Bénéficiaires
              </h3>
              <p className="text-[10px] text-slate-400 font-mono">Cumul des personnes assistées (FAO + PAM)</p>
            </div>
            <span className="text-[10px] font-bold bg-blue-50 dark:bg-blue-950 text-blue-750 dark:text-blue-300 px-2 py-0.5 rounded font-mono">
              2021 - 2025
            </span>
          </div>

          {/* SVG Canvas Container */}
          <div className="relative pt-4">
            <svg 
              viewBox={`0 0 ${chartWidth} ${chartHeight}`} 
              className="w-full h-auto overflow-visible select-none"
            >
              {/* Grid Lines */}
              {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
                const value = Math.round(ratio * maxBeneficiaries);
                const y = chartHeight - paddingBottom - ratio * (chartHeight - paddingTop - paddingBottom);
                return (
                  <g key={ratio} opacity="0.15">
                    <line 
                      x1={paddingLeft} 
                      y1={y} 
                      x2={chartWidth - paddingRight} 
                      y2={y} 
                      stroke="currentColor" 
                      strokeWidth="1" 
                    />
                    <text 
                      x={paddingLeft - 8} 
                      y={y + 3} 
                      fontSize="9" 
                      textAnchor="end" 
                      className="fill-current text-slate-500 font-mono"
                    >
                      {value / 1000}k
                    </text>
                  </g>
                );
              })}

              {/* Area under the line */}
              <path 
                d={areaD} 
                className="fill-current text-blue-50 dark:text-blue-950/20" 
                opacity="0.8" 
              />

              {/* Path Line */}
              <path 
                d={pathD} 
                fill="none" 
                stroke="#1d4ed8" 
                strokeWidth="3.5" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
              />

              {/* Chart Points */}
              {yearlyProgress.map((item, index) => {
                const { x, y } = getCoordinates(index, item.beneficiaries);
                const isHovered = hoveredYear === index;
                return (
                  <g 
                    key={index}
                    onMouseEnter={() => setHoveredYear(index)}
                    onMouseLeave={() => setHoveredYear(null)}
                    className="cursor-pointer"
                  >
                    <circle 
                      cx={x} 
                      cy={y} 
                      r={isHovered ? 7 : 4.5} 
                      className="fill-current text-amber-400" 
                      stroke="#1d4ed8" 
                      strokeWidth="2" 
                    />
                    {/* Hover text label */}
                    <text
                      x={x}
                      y={chartHeight - paddingBottom + 15}
                      fontSize="9"
                      textAnchor="middle"
                      className={`font-mono font-bold ${isHovered ? 'text-blue-700 dark:text-blue-400 fill-current' : 'text-slate-400 fill-current'}`}
                    >
                      {item.year}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Simulated Tooltip */}
            {hoveredYear !== null && (
              <div className="absolute top-2 left-16 bg-slate-900/95 text-white rounded-lg p-2.5 text-[11px] shadow-lg border border-slate-800 backdrop-blur-sm animate-in fade-in duration-200 font-sans pointer-events-none">
                <span className="font-bold block text-amber-400 font-mono">Année {yearlyProgress[hoveredYear].year}</span>
                <span className="block mt-0.5">Bénéficiaires: <strong className="font-mono">{yearlyProgress[hoveredYear].beneficiaries.toLocaleString()} pers.</strong></span>
                <span className="block text-blue-300 text-[10px]">Rations: <strong className="font-mono">{yearlyProgress[hoveredYear].foodDistributed} T</strong> | Riz/Maïs: <strong className="font-mono">{yearlyProgress[hoveredYear].seedsDistributed} T</strong></span>
              </div>
            )}
          </div>

          <p className="text-[10px] text-slate-400 leading-relaxed pt-2">
            * Note: L'augmentation marquée de 2023 à 2025 correspond au co-financement accru du Fonds fiduciaire d'aide d'urgence et à l'accélération du programme de cantines.
          </p>
        </div>

        {/* Budget distribution semi-donut / circular overview */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-150 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="font-extrabold text-slate-800 dark:text-slate-100 text-sm md:text-base font-sans flex items-center gap-2">
              <PieChart size="16" className="text-blue-700" /> Répartition Budgétaire du Fonds
            </h3>
            <p className="text-[10px] text-slate-400 font-mono">Part de financement par pôle d'action principal</p>
          </div>

          {/* Graphical ring stack */}
          <div className="flex flex-col items-center justify-center space-y-4 py-2">
            <div className="relative w-36 h-36 flex items-center justify-center">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border-[10px] border-slate-100 dark:border-slate-800" />
              {/* Concentric layered indicators representing budget */}
              <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                {/* Segment 1: Cantines (PAM) - 45% */}
                <circle 
                  cx="18" cy="18" r="14" 
                  fill="none" 
                  stroke="#1e40af" 
                  strokeWidth="3.2" 
                  strokeDasharray="45 100" 
                  strokeDashoffset="0"
                />
                {/* Segment 2: Résilience (FAO) - 35% */}
                <circle 
                  cx="18" cy="18" r="14" 
                  fill="none" 
                  stroke="#3b82f6" 
                  strokeWidth="3.2" 
                  strokeDasharray="35 100" 
                  strokeDashoffset="-45"
                />
                {/* Segment 3: Urgences (PAM) - 12% */}
                <circle 
                  cx="18" cy="18" r="14" 
                  fill="none" 
                  stroke="#6366f1" 
                  strokeWidth="3.2" 
                  strokeDasharray="12 100" 
                  strokeDashoffset="-80"
                />
                {/* Segment 4: Agroforesterie (FAO) - 8% */}
                <circle 
                  cx="18" cy="18" r="14" 
                  fill="none" 
                  stroke="#fbbf24" 
                  strokeWidth="3.2" 
                  strokeDasharray="8 100" 
                  strokeDashoffset="-92"
                />
              </svg>
              
              <div className="absolute text-center">
                <span className="text-xl font-black text-slate-800 dark:text-slate-100">20M</span>
                <span className="block text-[9px] text-slate-400 font-mono uppercase tracking-widest mt-0.5">USD cumulés</span>
              </div>
            </div>

            {/* Custom chart legend */}
            <div className="w-full grid grid-cols-2 gap-3 text-left">
              {distributionByPartner.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color === '#047857' ? '#fbbf24' : item.color }} />
                    <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300 leading-none truncate max-w-[130px]" title={item.name}>
                      {item.name}
                    </span>
                  </div>
                  <div className="pl-4">
                    <span className="text-xs font-black font-mono text-slate-700 dark:text-slate-200">{item.value}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Regional Impact metrics table with progress bars */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-150 dark:border-slate-800 p-6 shadow-sm space-y-6">
        <div>
          <h3 className="font-extrabold text-slate-800 dark:text-slate-100 text-sm md:text-base font-sans flex items-center gap-2">
            <Landmark size="16" className="text-blue-700" /> Ventilation et Répartition par Zone Régionale
          </h3>
          <p className="text-[10px] text-slate-400 font-mono">Rations alimentaires distribuées (T) et projets de terrain ouverts</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
            <thead className="bg-slate-50 dark:bg-slate-950/40 text-slate-500 font-bold border-b border-slate-100 dark:border-slate-800">
              <tr>
                <th className="p-3">Région Administrative</th>
                <th className="p-3 text-right">Volume Vivres (T)</th>
                <th className="p-3 text-right">Bénéficiaires</th>
                <th className="p-3 text-right">Projets Actifs</th>
                <th className="p-3">Taux d'Aide Relative</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium">
              {regionalImpact.map((item, index) => {
                // Calculate percentage (based on max volume of 4500)
                const percent = Math.round((item.tonnage / 4500) * 100);
                return (
                  <tr key={index} className="hover:bg-slate-50/40 dark:hover:bg-slate-950/10">
                    <td className="p-3 font-bold text-slate-800 dark:text-slate-100">{item.region}</td>
                    <td className="p-3 text-right font-mono text-slate-700 dark:text-slate-300">{item.tonnage.toLocaleString()} T</td>
                    <td className="p-3 text-right font-mono text-slate-700 dark:text-slate-300">{item.beneficiaries.toLocaleString()} pers.</td>
                    <td className="p-3 text-right">
                      <span className="inline-flex items-center justify-center px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-blue-750 dark:text-blue-450 text-blue-700 dark:text-blue-400 font-bold font-mono">
                        {item.projects}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="flex items-center gap-3 w-40">
                        <div className="flex-1 bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                          <div 
                            className="bg-blue-700 h-full rounded-full transition-all duration-500" 
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                        <span className="text-[10px] font-mono text-slate-400">{percent}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
