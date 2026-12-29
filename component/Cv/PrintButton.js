"use client";

import { buttonClass } from "../ButtonLink";

export const PrintButton = ({ label }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <button type="button" onClick={handlePrint} className={buttonClass()}>
      {label}
    </button>
  );
};
