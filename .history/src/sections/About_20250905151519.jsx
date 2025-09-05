import React from "react";

function About() {
  return (
    <section id="about" className="py-20 bg-[#fff8f0] text-center">
      <div className="container mx-auto">
        <h2 className="text-4xl font-bold text-red-600 mb-6">من نحن</h2>
        <p className="max-w-2xl mx-auto text-lg text-gray-700">
          مطعم <span className="font-bold text-orange-500">لافا برجر</span> بدأ بفكرة بسيطة:
          نقدم أحلى برجر بالنكهات النارية اللي تخلي تجربتك مختلفة.
          كل وجبة محضرة بعناية من أجود المكونات، وبجودة تليق بيك.
        </p>
      </div>
    </section>
  );
}

export default About;
