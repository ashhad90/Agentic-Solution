import { useEffect, useState } from "react";

export function ScrollProgress() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollY(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-1 bg-gray-dark z-50">
      <div 
        className="h-full bg-gradient-to-r from-neon to-accent transition-all duration-300 ease-out"
        style={{ width: `${scrollY}%` }}
      />
    </div>
  );
}