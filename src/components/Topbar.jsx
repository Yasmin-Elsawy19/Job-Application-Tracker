export default function Topbar({ toggleSidebar }) {
  return (
    <div className="flex items-center justify-between bg-white shadow px-4 py-3">
      
      <button
        onClick={toggleSidebar}
        className="md:hidden text-xl"
      >
        ☰
      </button>

      <h1 className="font-bold text-sm sm:text-base">
        Dashboard 
      </h1>

      <div className="hidden sm:block">👤 Yasmin</div>
    </div>
  );
}