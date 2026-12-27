const ProfileDropdown = ({
  isOpen,
  onToggle,
  avatar,
  companyName,
  email,
  userRole,
  onLogout,
}) => {
  const initial = companyName?.trim().charAt(0).toUpperCase() || "U";

  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-label="Open profile menu"
        aria-expanded={isOpen}
        className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-gray-200 bg-violet-100 text-sm font-semibold text-violet-700"
      >
        {avatar ? (
          <img src={avatar} alt="" className="h-full w-full object-cover" />
        ) : (
          initial
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 z-10 mt-2 w-56 rounded-xl border border-gray-100 bg-white p-3 shadow-lg">
          <div className="px-2 py-1">
            <p className="truncate text-sm font-semibold text-gray-900">
              {companyName}
            </p>
            <p className="truncate text-xs text-gray-500">{email}</p>
            {userRole && (
              <p className="mt-1 text-xs text-gray-500">{userRole}</p>
            )}
          </div>
          <a
            href="/profile"
            className="mt-2 block rounded-lg px-2 py-2 text-sm text-gray-700 hover:bg-gray-50"
          >
            Profile
          </a>
          <button
            type="button"
            onClick={onLogout}
            className="w-full rounded-lg px-2 py-2 text-left text-sm text-red-600 hover:bg-red-50"
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;