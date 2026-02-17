import { useAuthStore } from '../store/authStore.ts'

export default function HomePage() {
    const { user, logout } = useAuthStore();

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <h1 className="text-xl font-bold">Task Manager</h1>
                        </div>
                        <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700">
                Bonjour, {user?.name}
              </span>
                            <button
                                onClick={logout}
                                className="bg-red-500 text-white px-4 py-2 rounded-md text-sm hover:bg-red-600"
                            >
                                Déconnexion
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="px-4 py-6 sm:px-0">
                    <div className="border-4 border-dashed border-gray-200 rounded-lg h-96 flex items-center justify-center">
                        <p className="text-gray-500 text-lg">
                            🚧 Board à venir... 🚀
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
}