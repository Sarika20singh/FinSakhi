import { useState, useMemo } from "react";

export default function EMI() {
  const [loanAmount, setLoanAmount] = useState(500000);
  const [interestRate, setInterestRate] = useState(10);
  const [tenure, setTenure] = useState(24);

  const calculations = useMemo(() => {
    const principal = loanAmount;
    const monthlyRate = interestRate / 12 / 100;
    const months = tenure;

    const emi =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);

    const totalAmount = emi * months;
    const totalInterest = totalAmount - principal;

    return {
      emi: Math.round(emi),
      totalAmount: Math.round(totalAmount),
      totalInterest: Math.round(totalInterest),
      principalPercent: Math.round((principal / totalAmount) * 100),
      interestPercent: Math.round((totalInterest / totalAmount) * 100),
    };
  }, [loanAmount, interestRate, tenure]);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <section className="min-h-screen bg-slate-50 py-24">
      <div className="max-w-6xl mx-auto px-6">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-4">
            EMI Calculator
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
            Plan Your Loan{" "}
            <span className="text-emerald-600">Repayments</span>
          </h1>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            Calculate your monthly EMI and understand your repayment structure.
          </p>
        </div>

        {/* ================= MAIN GRID ================= */}
        <div className="grid lg:grid-cols-2 gap-10">

          {/* ================= INPUTS ================= */}
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-8">

            {/* Loan Amount */}
            <div>
              <div className="flex justify-between mb-2">
                <p className="font-medium">Loan Amount</p>
                <p className="font-semibold text-emerald-600">
                  {formatCurrency(loanAmount)}
                </p>
              </div>
              <input
                type="range"
                min={50000}
                max={10000000}
                step={50000}
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="w-full"
              />
            </div>

            {/* Interest Rate */}
            <div>
              <div className="flex justify-between mb-2">
                <p className="font-medium">Interest Rate (Annual)</p>
                <p className="font-semibold text-emerald-600">
                  {interestRate}%
                </p>
              </div>
              <input
                type="range"
                min={5}
                max={30}
                step={0.5}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full"
              />
            </div>

            {/* Tenure */}
            <div>
              <div className="flex justify-between mb-2">
                <p className="font-medium">Loan Tenure</p>
                <p className="font-semibold text-emerald-600">
                  {tenure} Months
                </p>
              </div>
              <input
                type="range"
                min={6}
                max={360}
                step={6}
                value={tenure}
                onChange={(e) => setTenure(Number(e.target.value))}
                className="w-full"
              />
            </div>
          </div>

          {/* ================= RESULTS ================= */}
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">

            <div className="mb-8">
              <p className="text-sm text-slate-500">Monthly EMI</p>
              <p className="text-4xl font-bold text-emerald-600">
                {formatCurrency(calculations.emi)}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 rounded-xl bg-slate-50">
                <p className="text-xs text-slate-500">Principal</p>
                <p className="font-semibold">
                  {formatCurrency(loanAmount)}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50">
                <p className="text-xs text-slate-500">Total Interest</p>
                <p className="font-semibold text-orange-600">
                  {formatCurrency(calculations.totalInterest)}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 mb-6">
              <p className="text-xs text-slate-500">Total Amount Payable</p>
              <p className="text-xl font-bold">
                {formatCurrency(calculations.totalAmount)}
              </p>
            </div>

            {/* Breakdown Bar */}
            <div>
              <div className="h-4 rounded-full overflow-hidden flex">
                <div
                  className="bg-emerald-500"
                  style={{ width: `${calculations.principalPercent}%` }}
                />
                <div
                  className="bg-orange-400"
                  style={{ width: `${calculations.interestPercent}%` }}
                />
              </div>
              <div className="flex justify-between mt-2 text-xs">
                <span>Principal ({calculations.principalPercent}%)</span>
                <span>Interest ({calculations.interestPercent}%)</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
