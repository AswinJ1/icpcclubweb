import { motion } from "framer-motion";
import { ReactNode } from "react";

interface MechanicalButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "electric-pink" | "neon-green" | "gold" | "black" | "white";
  size?: "sm" | "md" | "lg";
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

export default function MechanicalButton({
  children,
  onClick,
  variant = "black",
  size = "md",
  className = "",
  disabled = false,
  type = "button",
  ...props
}: MechanicalButtonProps) {
  const baseClasses = "font-black border-4 border-black transition-all duration-150 relative overflow-hidden";
  
  const variantClasses = {
    "electric-pink": "electric-pink text-white hover:bg-black hover:text-electric-pink",
    "neon-green": "neon-green text-black hover:bg-black hover:text-neon-green",
    "gold": "gold text-black hover:bg-black hover:text-gold",
    "black": "bg-black text-white hover:bg-electric-pink hover:text-white",
    "white": "bg-white text-black hover:bg-neon-green hover:text-black"
  };

  const sizeClasses = {
    sm: "px-3 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  const disabledClasses = disabled 
    ? "bg-gray-300 text-gray-500 border-gray-400 cursor-not-allowed"
    : "";

  return (
    <motion.button
      type={type}
      onClick={disabled ? undefined : onClick}
      className={`
        ${baseClasses}
        ${disabled ? disabledClasses : variantClasses[variant]}
        ${sizeClasses[size]}
        ${className}
      `}
      disabled={disabled}
      whileHover={disabled ? {} : { 
        y: -4,
        boxShadow: "8px 8px 0px #000"
      }}
      whileTap={disabled ? {} : { 
        y: 0,
        boxShadow: "2px 2px 0px #000"
      }}
      initial={{
        boxShadow: "4px 4px 0px #000"
      }}
      {...props}
    >
      {/* Mechanical keyboard switch effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
      />
      
      {/* Switch stem effect */}
      <motion.div
        className="absolute top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-black/30 rounded-full"
        whileTap={{ y: 2 }}
        transition={{ duration: 0.1 }}
      />
      
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}