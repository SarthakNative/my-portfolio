"use client";

import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Card } from "./ui/card";

const testimonials = [
  {
    name: "Nikhil Patel",
    role: "UI UX designer at pabbly",
    image: "https://avatars.githubusercontent.com/u/1234567?v=4",
    content: "Sarthak is always helpful for providing assistance to juniors and makes things work smoothly with design team."
  },
  {
    name: "Aditya Srivastava",
    role: "MERN developer at pabbly",
    image: "https://avatars.githubusercontent.com/u/2345678?v=4",
    content: "Working with sarthak is fun, he's ready to adapt and learn."
  },
  {
    name: "Yash Barman",
    role: "Ex-ROR developer at Kreeti Technologies",
    image: "https://avatars.githubusercontent.com/u/3456789?v=4",
    content: "Sarthak is my college friend and we got placed in the same company at campus, i worked along with him remotely, it was fun."
  },
  {
    name: "Ajinkya Vidhwans",
    role: "PHP developer at Hummingbird web solutions",
    image: "https://avatars.githubusercontent.com/u/4567890?v=4",
    content: "Sarthak has a good grasping power and makes the work environment around himself good."
  },
  {
    name: "Ritik Jain",
    role: "Ex Intern at Reak Infotech",
    image: "https://avatars.githubusercontent.com/u/5678901?v=4",
    content: "Sarthak is respectful to juniors and interns."
  },
  {
    name: "Ankit Mandli",
    role: "Design Team lead at Pabbly",
    image: "https://avatars.githubusercontent.com/u/6789012?v=4",
    content: "At times, it is difficult for design team members to understand full-stack flow, sarthak's approach was helpful in designing industry level products."
  }
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 overflow-hidden bg-black">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-normal mb-4">Reviews from colleagues</h2>
          <p className="text-muted-foreground text-lg">
           Following are some reviews from my colleagues in past organizations about what it was like working with me.
          </p>
        </motion.div>

        <div className="relative flex flex-col antialiased">
          <div className="relative flex overflow-hidden py-4">
            <div className="animate-marquee flex min-w-full shrink-0 items-stretch gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={`${index}-1`} className="w-[400px] shrink-0 bg-black/40 backdrop-blur-xl border-white/5 hover:border-white/10 transition-all duration-300 p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={testimonial.image} />
                      <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-medium text-white/90">{testimonial.name}</h4>
                      <p className="text-sm text-white/60">{testimonial.role}</p>
                    </div>
                  </div>
                  <p className="text-white/70 leading-relaxed">
                    {testimonial.content}
                  </p>
                </Card>
              ))}
            </div>
            <div className="animate-marquee flex min-w-full shrink-0 items-stretch gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={`${index}-2`} className="w-[400px] shrink-0 bg-black/40 backdrop-blur-xl border-white/5 hover:border-white/10 transition-all duration-300 p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={testimonial.image} />
                      <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-medium text-white/90">{testimonial.name}</h4>
                      <p className="text-sm text-white/60">{testimonial.role}</p>
                    </div>
                  </div>
                  <p className="text-white/70 leading-relaxed">
                    {testimonial.content}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;