import React, { useState } from 'react';
import { Calculator, ArrowRight, CheckCircle2, IndianRupee } from 'lucide-react';

export default function EmiCalculator({ onOpenFormModal }) {
  const [loanAmount, setLoanAmount] = useState(2500000); // 25 Lakhs
  const [interestRate, setInterestRate] = useState(8.5); // 8.5%
  const [tenureYears, setTenureYears] = useState(15); // 15 years

  // Monthly EMI Calculation
  const monthlyRate = interestRate / 12 / 100;
  const totalMonths = tenureYears * 12;
  
  const monthlyEmi = Math.round(
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
    (Math.pow(1 + monthlyRate, totalMonths) - 1)
  );

  const totalPayment = monthlyEmi * totalMonths;
  const totalInterest = totalPayment - loanAmount;

  const formatCurrency = (val) => {
    return '₹ ' + val.toLocaleString('en-IN');
  };

  return (
    <section className="py-20 bg-brand-blue-50/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-brand-blue-200 text-brand-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Calculator className="w-3.5 h-3.5 text-brand-green-500" />
            Financial Planning
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Villa Plot <span className="text-brand-green-500">EMI Calculator</span>
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Calculate your monthly investments and check bank loan eligibility for your villa plot. Real Mithra provides pre-approved loan support with top banks up to 80%.
          </p>
        </div>

        {/* Calculator Body */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-brand-blue-200 shadow-xl max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Sliders Column */}
            <div className="lg:col-span-7 space-y-7">
              
              {/* Slider 1: Loan Amount */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-extrabold text-slate-700">Estimated Loan / Investment Amount</label>
                  <span className="text-base font-bold text-brand-blue-700 bg-brand-blue-50 px-3 py-1 rounded-lg border border-brand-blue-200">
                    {formatCurrency(loanAmount)}
                  </span>
                </div>
                <input
                  type="range"
                  min="500000"
                  max="15000000"
                  step="50000"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-green-500"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1 font-semibold">
                  <span>₹ 5 Lakhs</span>
                  <span>₹ 75 Lakhs</span>
                  <span>₹ 1.5 Crores</span>
                </div>
              </div>

              {/* Slider 2: Interest Rate */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-extrabold text-slate-700">Annual Interest Rate (% p.a.)</label>
                  <span className="text-base font-bold text-brand-blue-700 bg-brand-blue-50 px-3 py-1 rounded-lg border border-brand-blue-200">
                    {interestRate}%
                  </span>
                </div>
                <input
                  type="range"
                  min="6.5"
                  max="14"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-green-500"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1 font-semibold">
                  <span>6.5%</span>
                  <span>10%</span>
                  <span>14%</span>
                </div>
              </div>

              {/* Slider 3: Loan Tenure */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-extrabold text-slate-700">Tenure (Years)</label>
                  <span className="text-base font-bold text-brand-blue-700 bg-brand-blue-50 px-3 py-1 rounded-lg border border-brand-blue-200">
                    {tenureYears} Years ({tenureYears * 12} Months)
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="30"
                  step="1"
                  value={tenureYears}
                  onChange={(e) => setTenureYears(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-green-500"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1 font-semibold">
                  <span>1 Year</span>
                  <span>15 Years</span>
                  <span>30 Years</span>
                </div>
              </div>

              {/* Approved Bank Partners */}
              <div className="pt-2">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Partner Banks for Fast Approvals:
                </p>
                <div className="flex flex-wrap gap-2 text-xs font-bold text-slate-700">
                  <span className="px-3 py-1 bg-slate-100 rounded-md">SBI</span>
                  <span className="px-3 py-1 bg-slate-100 rounded-md">HDFC</span>
                  <span className="px-3 py-1 bg-slate-100 rounded-md">ICICI</span>
                  <span className="px-3 py-1 bg-slate-100 rounded-md">Axis Bank</span>
                  <span className="px-3 py-1 bg-slate-100 rounded-md">LIC HFL</span>
                </div>
              </div>

            </div>

            {/* Results Card */}
            <div className="lg:col-span-5 bg-gradient-to-br from-brand-blue-700 to-brand-blue-900 rounded-2xl p-6 sm:p-8 text-white shadow-xl flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-brand-green-400">
                  Monthly Repayment
                </span>
                <div className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
                  {formatCurrency(monthlyEmi)}
                  <span className="text-xs font-normal text-brand-blue-200 block sm:inline sm:ml-2">/ month</span>
                </div>

                <div className="mt-6 space-y-3 pt-6 border-t border-brand-blue-500/50">
                  <div className="flex justify-between text-sm">
                    <span className="text-brand-blue-200">Principal Amount:</span>
                    <span className="font-bold text-white">{formatCurrency(loanAmount)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-brand-blue-200">Total Interest:</span>
                    <span className="font-bold text-brand-green-400">{formatCurrency(totalInterest)}</span>
                  </div>
                  <div className="flex justify-between text-sm pt-2 border-t border-brand-blue-500/30">
                    <span className="text-brand-blue-100 font-semibold">Total Payable:</span>
                    <span className="font-extrabold text-white">{formatCurrency(totalPayment)}</span>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onOpenFormModal(`Loan Inquiry: ${formatCurrency(loanAmount)}`)}
                  className="w-full bg-brand-green-500 hover:bg-brand-green-600 text-white font-extrabold py-3.5 px-4 rounded-xl text-sm shadow-lg transition-all flex items-center justify-center gap-2 group"
                >
                  <span>Apply for Loan Assistance</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
                <p className="text-[11px] text-center text-brand-blue-200 mt-2">
                  *Indicative calculation. Subject to credit score and bank terms.
                </p>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
