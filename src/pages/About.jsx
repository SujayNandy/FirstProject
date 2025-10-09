const members = [
  {
    id: 1,
    name: "Alice Johnson",
    profession: "Software Engineer",
    bio: "Passionate about building scalable web apps and learning new technologies.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    posts: ["Launched new website!", "Attended React Conference 2025"]
  },
  {
    id: 2,
    name: "Bob Smith",
    profession: "UI/UX Designer",
    bio: "Designing user-friendly interfaces and improving user experience.",
    image: "https://randomuser.me/api/portraits/men/46.jpg",
    posts: ["Redesigned landing page.", "Created new icon set."]
  },
  // Add more members here
];

function TeamPortfolio() {
  return (
    <div className="bg-gray-100 min-h-screen py-12 px-6">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-12">
        Our Team
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {members.map((member) => (
          <div
            key={member.id}
            className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition"
          >
            <img
              src={member.image}
              alt={member.name}
              className="w-32 h-32 mx-auto rounded-full object-cover mb-4"
            />
            <h2 className="text-xl font-semibold text-center text-gray-800">
              {member.name}
            </h2>
            <p className="text-center text-gray-500 mb-4">{member.profession}</p>
            <p className="text-gray-600 mb-4">{member.bio}</p>

            <details className="text-gray-700">
              <summary className="cursor-pointer font-medium mb-2">
                Posts ({member.posts.length})
              </summary>
              <ul className="mt-2 list-disc list-inside space-y-1">
                {member.posts.map((post, index) => (
                  <li key={index}>{post}</li>
                ))}
              </ul>
            </details>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TeamPortfolio;
