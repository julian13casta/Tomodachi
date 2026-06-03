function Logo({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <div className={`${className} rounded-full overflow-hidden ring-2 ring-dorado-suave/30 shadow-md`}>
      <img
        src="/favicon.svg.png"
        alt="Tomodachi Teppanyaki"
        className="w-full h-full object-cover"
      />
    </div>
  );
}

export default Logo;
