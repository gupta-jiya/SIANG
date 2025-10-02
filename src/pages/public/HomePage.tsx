import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FileCheck,
  Users,
  TrendingUp,
  Shield,
  Zap,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Menu
} from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import LoginModal from '../../components/common/LoginModal';

const HomePage: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedState, setSelectedState] = useState<string>('About North East');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const bannerImages = [
    '/assets/images/states/state1.png',
    '/assets/images/states/state2.png',
    '/assets/images/states/state3.png',
    '/assets/images/states/state4.png',
    '/assets/images/states/state5.png',
    '/assets/images/states/state6.png',
    '/assets/images/states/state7.png',
    '/assets/images/states/state8.png',
  ];

  const northEastStates = [
    {
      name: 'ARUNACHAL-PRADESH',
      image: '/assets/images/states/state8.png',
      description: 'Arunachal Pradesh, the "Land of the Rising Sun," is known for its pristine natural beauty, diverse tribal cultures, and strategic location. The state has immense potential in tourism, hydropower, and horticulture sectors.'
    },
    {
      name: 'ASSAM',
      image: '/assets/images/states/state2.png',
      description: 'Assam is famous for its tea gardens, silk industry, and rich cultural heritage. The state is a major producer of crude oil and natural gas, and has significant opportunities in agriculture and tourism.'
    },
    {
      name: 'MANIPUR',
      image: '/assets/images/states/state5.png',
      description: 'Manipur, the "Jewel of India," is renowned for its natural beauty, rich traditions, and sports culture. The state has potential in handloom, handicrafts, sericulture, food processing, bamboo processing, and information technology.'
    },
    {
      name: 'MEGHALAYA',
      image: '/assets/images/states/state3.png',
      description: 'Meghalaya, the "Abode of Clouds," is known for its scenic beauty, living root bridges, and matrilineal society. The state has opportunities in tourism, mining, horticulture, and organic farming.'
    },
    {
      name: 'About North East',
      image: '/assets/images/states/NE.webp',
      description: 'The North Eastern Region comprises eight states: Arunachal Pradesh, Assam, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim, and Tripura. This region is known for its rich biodiversity, cultural diversity, and strategic importance.'
    },
    {
      name: 'MIZORAM',
      image: '/assets/images/states/state7.png',
      description: 'Mizoram, the "Land of the Highlanders," is known for its scenic beauty and vibrant culture. The state has potential in bamboo-based industries, horticulture, tourism, and handloom & handicrafts.'
    },
    {
      name: 'NAGALAND',
      image: '/assets/images/states/state4.png',
      description: 'Nagaland is known for its diverse tribal cultures, festivals, and natural beauty. The state has opportunities in tourism, horticulture, sericulture, and handicrafts, particularly in traditional arts and crafts.'
    },
    {
      name: 'SIKKIM',
      image: '/assets/images/states/state1.png',
      description: 'Sikkim, India\'s first fully organic state, is known for its biodiversity, Buddhist monasteries, and mountain tourism. The state has potential in organic farming, tourism, hydropower, and medicinal plants.'
    },
    {
      name: 'TRIPURA',
      image: '/assets/images/states/state6.png',
      description: 'Tripura is known for its natural beauty, rich cultural heritage, and handicrafts. The state has opportunities in bamboo and rubber industries, tourism, tea cultivation, and information technology.'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerImages.length);
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(timer);
  }, [bannerImages.length]);
  const features = [
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'AI-Based Assessment',
      description: 'Initial DPR evaluation with risk scoring and compliance verification.'
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Engineer Verification',
      description: 'Review by qualified technical experts for final approval.'
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'Appeal Mechanism',
      description: 'Structured process for review and reconsideration of decisions.'
    },
    {
      icon: <BarChart3 className="h-8 w-8" />,
      title: 'Status Tracking',
      description: 'Real-time updates on DPR review status and project milestones.'
    }
  ];

  const keyInfo = [
    { title: '8 States', subtitle: 'Complete NE Region Coverage' },
    { title: '3-Stage Review', subtitle: 'AI + Engineer + Appeal' },
    { title: 'Real-time Updates', subtitle: '24/7 Status Tracking' },
    { title: 'Secure Platform', subtitle: 'Government-Grade Security' }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-primary shadow-md sticky top-0 z-50">
        <div className="container-custom">
          <div className="flex items-center justify-between py-3">
            {/* Logo and Title */}
            <Link to="/" className="flex items-center space-x-3">
              <img
                src="https://nesetu.mdoner.gov.in/vikassetu/public/images/logo.png"
                alt="Ministry of Development of North Eastern Region"
                className="h-14 md:h-16 object-contain"
              />
              <div className="hidden lg:block">
                <h1 className="text-white text-base font-bold leading-tight tracking-wide">
                  MINISTRY OF DEVELOPMENT OF NORTH EASTERN REGION
                </h1>
                <p className="text-blue-100 text-xs mt-0.5 tracking-wide">DPR Quality Assessment System</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <Link to="/" className="text-white text-sm font-medium hover:text-blue-100 transition-colors">
                Home
              </Link>
              <Link to="/about" className="text-white text-sm font-medium hover:text-blue-100 transition-colors">
                About
              </Link>
              <Link to="/help" className="text-white text-sm font-medium hover:text-blue-100 transition-colors">
                Help
              </Link>
              <div className="flex items-center space-x-3 ml-4 border-l border-blue-400 pl-6">
                <button
                  onClick={() => setIsLoginModalOpen(true)}
                  className="px-5 py-2 text-sm font-medium text-primary bg-white rounded hover:bg-blue-50 transition-colors"
                >
                  Login
                </button>
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <button className="md:hidden p-2 text-white">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section with Banner Carousel */}
      <section className="relative h-[400px] overflow-hidden mt-6">
        {/* Background Image Carousel */}
        <div className="absolute inset-0">
          {bannerImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={image}
                alt={`Northeast State ${index + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30"></div>
            </div>
          ))}
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 h-full flex items-center">
          <div className="container-custom">
            <div className="max-w-2xl text-white">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight text-gray-200">
                DPR Quality Assessment System
              </h1>
              <p className="text-lg md:text-xl text-gray-300 mb-8">
                AI-powered evaluation and expert review for North Eastern Region development projects
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => setIsLoginModalOpen(true)}
                  className="px-8 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-gray-100 transition-colors"
                >
                  Get Started
                </button>
                <Link
                  to="/about"
                  className="px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
          {bannerImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSlide ? 'bg-white w-6' : 'bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Key Information Section */}
      <section className="py-12 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {keyInfo.map((info, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">{info.title}</div>
                <div className="text-gray-600 text-sm">{info.subtitle}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary-dark mb-4">
              System Features
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover" hover>
                <div className="text-primary mb-4 flex justify-center">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-secondary-dark mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary-dark mb-4">
              Review Process
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '1', title: 'DPR Submission', desc: 'Submit Detailed Project Report through portal' },
              { step: '2', title: 'Preliminary Assessment', desc: 'AI-based risk and compliance evaluation' },
              { step: '3', title: 'Technical Review', desc: 'Evaluation by qualified engineers' },
              { step: '4', title: 'Project Monitoring', desc: 'Track approval status and milestones' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="mx-auto h-16 w-16 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-secondary-dark mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* North East States Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row gap-0">
            {/* States Grid - Blue Background */}
            <div className="lg:w-[60%] bg-primary p-8">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {northEastStates.map((state, index) => (
                  <div
                    key={index}
                    onClick={() => setSelectedState(state.name)}
                    className={`cursor-pointer rounded-lg overflow-hidden transition-all duration-300 ${
                      selectedState === state.name
                        ? 'ring-4 ring-yellow-400 shadow-xl scale-105'
                        : 'ring-2 ring-transparent hover:ring-yellow-300'
                    }`}
                  >
                    <div className="relative h-36 bg-gray-200">
                      <img
                        src={state.image}
                        alt={state.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/assets/images/states/placeholder.jpg';
                        }}
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-primary/95 py-2 px-2">
                        <p className="text-white text-xs font-bold text-center uppercase tracking-wide">
                          {state.name}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* State Details Panel - Green Background */}
            <div className="lg:w-[40%] bg-gradient-to-br from-green-700 to-green-800 p-8">
              <div className="text-white">
                <div className="mb-6">
                  <h2 className="text-3xl font-bold mb-2 text-white">NORTH EAST STATES</h2>
                  <div className="h-1 w-20 bg-yellow-400"></div>
                </div>

                <div className="bg-white text-green-900 py-3 px-4 rounded mb-6">
                  <h3 className="text-xl font-bold uppercase">
                    {selectedState}
                  </h3>
                </div>

                <div className="space-y-4">
                  <p className="text-sm leading-relaxed text-white">
                    {northEastStates.find(s => s.name === selectedState)?.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Login Modal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </div>
  );
};

export default HomePage;
