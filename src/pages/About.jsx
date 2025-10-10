// import img from '../pictures/img.jpg';
// import img2 from '../pictures/img2.jpg';
// etc.

const teachers = [
  { id: 1, name: "Alice Johnson", age: 34, position: "Math Teacher", image: "/pictures/img.jpg" },
  { id: 2, name: "Bob Smith", age: 29, position: "Physics Teacher", image: "/images/teacher2.jpg" },
  { id: 3, name: "Catherine Lee", age: 41, position: "Chemistry Teacher", image: "/images/teacher3.jpg" },
  { id: 4, name: "David Brown", age: 36, position: "English Teacher", image: "/images/teacher4.jpg" },
  { id: 5, name: "Eva Wilson", age: 30, position: "Biology Teacher", image: "/images/teacher5.jpg" },
  { id: 6, name: "Frank Thomas", age: 38, position: "History Teacher", image: "/images/teacher6.jpg" },
  { id: 7, name: "Grace Miller", age: 32, position: "Art Teacher", image: "/images/teacher7.jpg" },
  { id: 8, name: "Henry Davis", age: 45, position: "PE Teacher", image: "/images/teacher8.jpg" },
  { id: 9, name: "Isabella Martinez", age: 28, position: "Music Teacher", image: "/images/teacher9.jpg" },
  { id: 10, name: "Jack Wilson", age: 40, position: "CS Teacher", image: "/images/teacher10.jpg" },
];

function About() {
  return (
    <div className="bg-gray-100 min-h-screen py-22 px-6">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-12">
        আমাদের কর্মকর্তাবিন্দুসমূহ
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {teachers.map((teacher) => (
          <div
            key={teacher.id}
            className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition flex flex-col items-center"
          >
            <img
              src={teacher.image}
              alt={teacher.name}
              className="w-32 h-32 rounded-full object-cover mb-4"
            />
            <h2 className="text-xl font-semibold text-gray-800">{teacher.name}</h2>
            <p className="text-gray-500 mb-2">{teacher.position}</p>
            <p className="text-gray-600">Edad: {teacher.age}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default About;
