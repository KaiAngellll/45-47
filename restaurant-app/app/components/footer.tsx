import { restaurantInfo } from "~/data/restaurant";

export default function Footer() { 
    return (
        <footer className="bg-slate-950 text-gray-400 py-8 mt-16 border-t border-blue-900/50">
            <div className="max-w-6xl mx-auto px-4 text-center">
                {/* Название*/}
                <p className="text-lg font-bold text-white mb-2">Erarta</p>
                <p className="text-sm text-gray-400">{restaurantInfo.address}</p>
                <p className="text-sm text-gray-400 mt-1">{restaurantInfo.phone}</p>
                <p className="text-sm text-gray-400 mt-1">{restaurantInfo.workHours}</p>
                <p className="text-xs text-gray-500 mt-4">© 2026 Erarta — искусство и гастрономия</p>
            </div>
        </footer>
    );
}