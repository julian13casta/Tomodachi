function Logo({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <div className={className}>
      <img 
        src="/favicon.svg.png" 
        alt="Tomodachi Teppanyaki Logo" 
        className="w-full h-full object-contain"
      />
    </div>
  );
}

export default Logo;

