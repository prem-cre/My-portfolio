import React, { useEffect, useState } from "react";

import { roles } from "@/data/portfolio";

const RoleRotator = () => {
  const [activeRole, setActiveRole] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveRole((current) => (current + 1) % roles.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-wrap items-center gap-2 text-left lg:-mt-0">
      <span className="text-sm sm:text-xs md:text-sm lg:text-base text-neutral-500">
        I'm
      </span>
      <span
        key={activeRole}
        className="role-enter text-sm sm:text-xs md:text-sm lg:text-xs  font-semibold text-gray-700"
      >
        {roles[activeRole]}
      </span>
    </div>
  );
};

export default RoleRotator;
