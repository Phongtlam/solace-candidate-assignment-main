import { AdvocatesTable } from "../components/AdvocatesTable";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 flex flex-col gap-8">
      <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-2xl p-8 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold flex items-center justify-center gap-2 text-blue-600 mb-4">
            Solace Health
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Connect with qualified healthcare professionals who understand your
            unique needs
          </p>
        </div>
      </div>
      <AdvocatesTable />
    </main>
  );
}
