'use client';

export default function AboutUs() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content Section */}
          <div>
            <h1 className="text-4xl font-bold text-green-600 mb-8">About Us</h1>
            <div className="space-y-6 text-gray-500">
              <p className="text-lg leading-relaxed">
                Yuva Yojna is a comprehensive platform dedicated to empowering students across India 
                with the tools, guidance, and opportunities they need to build successful careers.
              </p>
              <p className="text-lg leading-relaxed">
                We believe that every student deserves access to quality career guidance, skill development 
                programs, and direct connections with industry leaders. Our platform bridges the gap between 
                education and employment, helping students discover their potential and achieve their dreams.
              </p>
             
            </div>
          </div>

          {/* Video Section */}
          <div className="relative">
            <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden shadow-lg">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/bNOWkB-6cmc"
                title="About Us Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
