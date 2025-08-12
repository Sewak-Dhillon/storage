import React from "react";

const Subscription = () => {
  const plans = [
    {
      title: "PERSONAL",
      price: "$5/mo",
      features: ["10 GB Storage", "250MB max file size"],
      bgColor: "bg-indigo-500",
      btnColor: "bg-gray-100",
    },
    {
      title: "PRO",
      price: "$15/mo",
      features: [ "100 GB Storage", "5GB max file size"],
      bgColor: "bg-indigo-500",
      btnColor: "bg-gray-100",
    },
    {
      title: "ENTERPRISE",
      price: "$30/mo",
      features: [ "Unlimited Storage", "5GB max file size"],
      bgColor: "bg-indigo-500",
      btnColor: "bg-gray-100",
    },
  ];

  return (
    <div className="flex flex-col gap-3 items-center min-h-screen">
      <h1 className="text-4xl font-bold mb-8">Subscribe Now</h1>
      <div className="flex flex-wrap justify-center gap-10">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`min-w-[250px] min-h-[350px] flex flex-col justify-evenly cursor-pointer transform transition-all duration-300 hover:scale-105 p-6 rounded-lg shadow-lg text-white ${plan.bgColor} hover:shadow-xl`}
          >
            <h2 className="text-2xl font-semibold text-center mb-4">{plan.title}</h2>
            <h3 className="text-4xl font-bold text-center mb-6">{plan.price}</h3>
            <ul className="mt-4 space-y-2 text-sm text-gray-200">
              {plan.features.map((feature, i) => (
                <li key={i} className="text-center">{feature}</li>
              ))}
            </ul>
            <button
              className={`mt-6 w-full py-2 rounded-lg text-md font-semibold text-black hover:bg-opacity-90 ${plan.btnColor}`}
            >
              Subscribe
            </button>
          </div>
        ))}
      </div>

      <p className="text-center mt-12 text-lg text-gray-400 max-w-3xl">
        Welcome to our Docs! We provide a seamless and secure way to store, organize, and access your important files, documents, photos, and more. Whether you're a professional, a student, or simply someone who wants to keep their digital life organized, our subscription plans are designed to cater to your needs with flexibility and ease.
      </p>
    </div>
  );
};

export default Subscription;
