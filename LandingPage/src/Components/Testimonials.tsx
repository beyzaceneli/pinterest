import { UserIcon } from '@heroicons/react/24/solid'

const users = Array(8).fill({
  name: "Beyza Çeneli",
  company: "Turown Endustriyel",
  description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
});

const Testimonials = () => {
  return (
    <section id="testimonials" className="bg-custom-white px-4 py-20 text-center">
      <div className="text-center mb-12">
        <h1 className="text-black text-4xl md:text-5xl font-bold mb-6">
          What Our Customers Say
        </h1>
        <p className="text-gray-600 text-lg">“Read the experiences of your real users.”</p>
      </div>

      {/* Kartları tek satırda 4 tane göstermek için grid kullanıyoruz */}
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {users.slice(0, 4).map((user, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 transition-all duration-200 hover:shadow-md"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 bg-[#eee7df] rounded-full flex items-center justify-center">
                <UserIcon className="h-8 w-8 custom-primary" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-black text-lg">{user.name}</p>
                <p className="text-sm text-gray-600">{user.company}</p>
              </div>
            </div>
            <p className="text-sm text-gray-700 text-left">{user.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
