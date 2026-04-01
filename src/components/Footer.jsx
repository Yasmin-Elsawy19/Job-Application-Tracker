export default function Footer() {
  return (
    <footer className="bg-white border-t mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between text-sm text-gray-600">

        <p>
          © {new Date().getFullYear()} All rights reserved
        </p>

        <p>
          Developed with ❤️ by{" "}
          <span className="font-semibold text-blue-600">
            Eng / Yasmin Elsawy
          </span>
        </p>

      </div>
    </footer>
  );
}