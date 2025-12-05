import React from 'react';
import { Star, Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    id: 1,
    name: "Sagar Yadav",
    role: "Business Analyst, Tech Mahindra",
    quote: "The accent training was a game changer for my career. I can now communicate with international clients confidently."
  },
  {
    id: 2,
    name: "Vedant Kesarkar",
    role: "Computer Engineering Graduate",
    quote: "Fluency Mavericks 2.0 helped me overcome my fear of public speaking. The practice sessions are incredibly helpful."
  },
  {
    id: 3,
    name: "Akash Singh",
    role: "Team Manager (Ex-TCS)",
    quote: "I never thought I could improve my vocabulary this fast. The structured approach in the Bravo batch is amazing."
  }
];

const getInitials = (name: string) => {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-white dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Stories of Transformation
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Hear from our students who have redefined their communication skills with Soken.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-slate-200 dark:border-slate-700 relative flex flex-col h-full"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-8 text-blue-200 dark:text-slate-600">
                <Quote className="h-12 w-12 opacity-50 transform rotate-180" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Quote Text */}
              <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed mb-8 flex-grow italic relative z-10">
                "{testimonial.quote}"
              </p>

              {/* User Info */}
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center border-2 border-blue-500 text-blue-700 dark:text-blue-300 font-bold text-lg shrink-0">
                  {getInitials(testimonial.name)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{testimonial.name}</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;