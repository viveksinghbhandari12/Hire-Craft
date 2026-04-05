import { motion } from 'framer-motion';

export default function Spinner({ className = '', size = 'md' }) {
  const ring = size === 'sm' ? 'h-5 w-5 border-2' : 'h-10 w-10 border-2';
  return (
    <div className={`flex items-center justify-center ${className}`} role="status" aria-label="Loading">
      <motion.div
        className={`${ring} rounded-full border-white/20 border-t-accent`}
        animate={{ rotate: 360 }}
        transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  );
}
