import IdCard from './components/IdCard'

function App() {
  // Array of person objects with id, name, role, department, and avatar
  const people = [
    {
      id: 'EMP001',
      name: 'Sarah Anderson',
      role: 'Senior Developer',
      department: 'Engineering',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop'
    },
    {
      id: 'EMP002',
      name: 'Michael Chen',
      role: 'Product Manager',
      department: 'Product',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop'
    },
    {
      id: 'EMP003',
      name: 'Emily Rodriguez',
      role: 'UX Designer',
      department: 'Design',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop'
    },
    {
      id: 'EMP004',
      name: 'James Thompson',
      role: 'QA Engineer',
      department: 'Quality Assurance',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">ID Card Generator</h1>
          <p className="text-lg text-gray-600">Employee Identification Cards</p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {people.map((person) => (
            <IdCard
              key={person.id}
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
