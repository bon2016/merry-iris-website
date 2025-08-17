"use client";

import React from "react";

type ButtonProps = {
  label: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
};

export const Button: React.FC<ButtonProps> = ({ label, onClick, type = "button", className }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={
        "inline-flex items-center justify-center rounded-md bg-black text-white px-4 py-2 text-sm hover:opacity-85 active:opacity-75 transition-colors " +
        (className ?? "")
      }
    >
      {label}
    </button>
  );
};

export default Button;


