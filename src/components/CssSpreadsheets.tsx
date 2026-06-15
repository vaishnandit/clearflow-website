import React from 'react';

export const MockSpreadsheet = () => (
  <div className="mock-sheet relative z-10 w-full max-w-[550px] mx-auto bg-white border border-[#D3CFC3] text-lg shadow-[20px_20px_0px_rgba(0,0,0,0.03)] font-mono">
    <div className="sheet-header grid grid-cols-[50px_1fr_1fr] bg-[#EAEAEA] border-b-2 border-[#D3CFC3]">
      <div className="cell header text-center text-[#666] font-semibold py-3 border-r border-[#D3CFC3]">A</div>
      <div className="cell header text-center text-[#666] font-semibold py-3 border-r border-[#D3CFC3]">B</div>
      <div className="cell header text-center text-[#666] font-semibold py-3">C</div>
    </div>
    <div className="sheet-row grid grid-cols-[50px_1fr_1fr] border-b border-[#D3CFC3]">
      <div className="cell index bg-[#F5F5F5] text-center text-[#999] py-5 border-r border-[#D3CFC3]">1</div>
      <div className="cell py-5 px-5 border-r border-[#D3CFC3] text-[#161616]">Inv_492</div>
      <div className="cell error bg-[#D83B011A] text-[#D83B01] font-semibold py-5 px-5">#N/A</div>
    </div>
    <div className="sheet-row grid grid-cols-[50px_1fr_1fr] border-b border-[#D3CFC3]">
      <div className="cell index bg-[#F5F5F5] text-center text-[#999] py-5 border-r border-[#D3CFC3]">2</div>
      <div className="cell py-5 px-5 border-r border-[#D3CFC3] text-[#161616]">Client_B</div>
      <div className="cell py-5 px-5 text-[#161616]">14/10/24</div>
    </div>
    <div className="sheet-row grid grid-cols-[50px_1fr_1fr]">
      <div className="cell index bg-[#F5F5F5] text-center text-[#999] py-5 border-r border-[#D3CFC3]">3</div>
      <div className="cell error bg-[#D83B011A] text-[#D83B01] font-semibold py-5 px-5 border-r border-[#D3CFC3]">#REF!</div>
      <div className="cell warning bg-[#FFC1071A] text-[#B38600] font-semibold py-5 px-5">MISSING</div>
    </div>
  </div>
);

export const CleanSpreadsheet = () => (
  <div className="mock-sheet clean-sheet relative z-10 w-full max-w-[550px] mx-auto bg-white border border-[#107C41] text-lg shadow-[-20px_-20px_0px_rgba(244,241,233,0.8),20px_20px_40px_rgba(0,0,0,0.1)] font-mono">
    <div className="sheet-header success grid grid-cols-[50px_1fr_1fr] bg-[#107C411A] border-b-2 border-[#107C41]">
      <div className="cell header text-center text-[#666] font-semibold py-3 border-r border-[#D3CFC3]">A</div>
      <div className="cell header text-center text-[#666] font-semibold py-3 border-r border-[#D3CFC3]">B</div>
      <div className="cell header text-center text-[#666] font-semibold py-3">C</div>
    </div>
    <div className="sheet-row grid grid-cols-[50px_1fr_1fr] border-b border-[#D3CFC3]">
      <div className="cell index bg-[#F5F5F5] text-center text-[#999] py-5 border-r border-[#D3CFC3]">1</div>
      <div className="cell py-5 px-5 border-r border-[#D3CFC3] text-[#161616]">INV-492</div>
      <div className="cell py-5 px-5 text-[#161616]">$1,450.00</div>
    </div>
    <div className="sheet-row grid grid-cols-[50px_1fr_1fr]">
      <div className="cell index bg-[#F5F5F5] text-center text-[#999] py-5 border-r border-[#D3CFC3]">2</div>
      <div className="cell py-5 px-5 border-r border-[#D3CFC3] text-[#161616]">INV-493</div>
      <div className="cell py-5 px-5 text-[#161616]">$2,100.00</div>
    </div>
  </div>
);

export const FormulaBanner = () => (
  <div className="bg-[#161616] text-[#F4F1E9] p-8 w-full max-w-[550px] mx-auto shadow-2xl rounded-sm">
    <code className="block font-mono text-xl md:text-2xl tracking-widest text-[#ccc] mb-4 break-all">
      <span className="text-[#D83B01] font-bold">=VLOOKUP(</span>A2, 'Messy Data'!$A$1:$F$5000, 6, FALSE<span className="text-[#D83B01] font-bold">) -{'>'} #REF!</span>
    </code>
    <p className="text-sm text-[#888] uppercase tracking-[0.1em] font-sans">
      The formula that broke at 4:55 PM on a Friday.<br/>We fix this permanently.
    </p>
  </div>
);
