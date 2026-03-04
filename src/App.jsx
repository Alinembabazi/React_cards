// Part 2: CardList (App) Component - Container component responsible for holding the data and rendering multiple ID cards
// Optional: if you have local avatar images, put them in src/assets and import them below
// import beatrice from './assets/beatrice.jpg'
// import alice from './assets/alice.jpg'
// import queen from './assets/queen.jpg'
import IdCard from './components/IdCard'

function App() {
  // Part 3: Define Your Data - Array of objects representing people with at least 3 distinct records
  const people = [
    {
      id: 'REG-1501',
      name: 'Mukagasirabo Beatrice',
      role: 'Frontend Developer',
      department: 'Frontend',
      avatar: 'https://via.placeholder.com/150/4F46E5/FFFFFF?text=MB'
    },
    {
      id: 'REG-1052',
      name: 'Uwase Alice',
      role: 'Backend Developer',
      department: 'Backend',
      avatar: 'https://via.placeholder.com/150/10B981/FFFFFF?text=UA'
    },
    {
      id: 'REG-1503',
      name: 'Queen Ada',
      role: 'Full Stack Developer',
      department: 'Full Stack',
      avatar: 'https://via.placeholder.com/150/F59E0B/FFFFFF?text=QA'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 flex flex-col items-center justify-center">
      <div className="w-full max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-3 tracking-tight">
            ID Card Generator
          </h1>
          <p className="text-lg text-gray-600">
            Generate beautiful employee identification cards
          </p>
        </div>

        {/* Part 3: List Rendering - Use .map() method to iterate over array of data */}
        {/* Part 3: Pass Data via Props - Render IdCard component and pass person's data as props */}
        {/* Part 3: Unique key prop - Assigned to each rendered element */}
        <div className="flex flex-wrap justify-center gap-8 w-full">
          {people.map((person) => (
            <IdCard
              key={person.id}  // Unique key for each card
              id={person.id}
              name={person.name}
              role={person.role}
              department={person.department}
              avatar={person.avatar}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
