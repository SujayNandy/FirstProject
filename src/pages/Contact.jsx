import React from 'react';

const ContactList = () => {
  const contacts = [
  {
    id: 1,
    name: "Tanvir Hossain",
    phone: "+8801712345678",
    email: "tanvir.hossain@example.com",
  },
  {
    id: 2,
    name: "Rumana Akter",
    phone: "+8801911122233",
    email: "rumana.akter@example.com",
  },
  {
    id: 3,
    name: "Farhan Kabir",
    phone: "+8801312345678",
    email: "farhan.kabir@example.com",
  },
  {
    id: 4,
    name: "Sumaiya Islam",
    phone: "+8801811223344",
    email: "sumaiya.islam@example.com",
  },
  {
    id: 5,
    name: "Nayeem Rahman",
    phone: "+8801600112233",
    email: "nayeem.rahman@example.com",
  },
  {
    id: 6,
    name: "Maliha Chowdhury",
    phone: "+8801511223344",
    email: "maliha.chowdhury@example.com",
  },
  {
    id: 7,
    name: "Ayman Karim",
    phone: "+8801711998877",
    email: "ayman.karim@example.com",
  },
  {
    id: 8,
    name: "Tahmina Haque",
    phone: "+8801400123456",
    email: "tahmina.haque@example.com",
  },
  {
    id: 9,
    name: "Zubair Ahmed",
    phone: "+8801988776655",
    email: "zubair.ahmed@example.com",
  },
  {
    id: 10,
    name: "Rifat Jahan",
    phone: "+8801300123456",
    email: "rifat.jahan@example.com",
  },
];

  return (
    <div className="p-6 max-w-3xl mx-auto py-15">
      <h2 className="text-2xl font-bold mb-4">Contact List</h2>
      <ul className="space-y-4">
        {contacts.map((contact) => (
          <li
            key={contact.id}
            className="border border-gray-200 rounded p-4 shadow-sm"
          >
            <h3 className="text-lg font-semibold">{contact.name}</h3>
            <p className="text-sm text-gray-700">📞 {contact.phone}</p>
            <p className="text-sm text-gray-700">✉️ {contact.email}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ContactList;
