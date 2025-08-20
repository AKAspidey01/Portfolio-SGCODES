import React, { useRef } from "react";

import user8 from "../../assets/images/avatars/female-08.jpg";
import user9 from "../../assets/images/avatars/female-03.jpg";
import user10 from "../../assets/images/avatars/female-10.jpg";
import user11 from "../../assets/images/avatars/brian-hughes.jpg";
import user14 from "../../assets/images/avatars/female-04.jpg";
import user15 from "../../assets/images/avatars/male-10.jpg";
import user16 from "../../assets/images/avatars/female-05.jpg";
import user17 from "../../assets/images/avatars/female-06.jpg";
import user18 from "../../assets/images/avatars/female-07.jpg";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const Testimonials = ({ scrollRef }) => {
  const AboutTestimonials = [
    {
      title: "Amy Caroline",
      rating: 5,
      image: user9,
      desc: "This platform is a game-changer! I went from knowing nothing about coding to building responsive websites with HTML, CSS, and Bootstrap in just a few weeks. The hands-on approach and interactive lessons make learning enjoyable and effective.",
    },
    {
      title: "Elizabeth Olsen",
      rating: 4,
      image: user14,
      desc: "I've tried several coding platforms, but this one stands out. The React and React Native courses are comprehensive, with clear explanations and practical exercises. I can confidently say that I am now a proficient React developer, thanks to this fantastic resource.",
    },
    {
      title: "Catherine",
      rating: 3,
      image: user10,
      desc: "Learning Angular seemed like a daunting task, but this website made it a breeze. The step-by-step tutorials and real-world projects helped me grasp the concepts quickly. I can now confidently build robust web applications using Angular.",
    },
    {
      title: "Jhon Doe",
      rating: 4,
      image: user15,
      desc: "Node.js was always on my to-learn list, and this platform made the process incredibly smooth. The Node.js course is well-structured, and the interactive coding challenges solidified my understanding. I'm now confidently working with server-side JavaScript.",
    },
    {
      title: "Brad Jhon",
      rating: 5,
      image: user11,
      desc: "Tailwind CSS has revolutionized my approach to styling. The concise lessons on this website helped me understand the utility-first approach and how to create beautiful, responsive designs efficiently. Tailwind is now my go-to CSS framework!",
    },
    {
      title: "Gomez",
      rating: 4,
      image: user8,
      desc: "Bootstrap has been a staple in web development, and this website's Bootstrap course does justice to its power. The lessons are clear, concise, and the hands-on projects allow you to apply what you've learned immediately. Highly recommended!",
    },
  ];



  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [1, 0], ["80%", "-400%"]);


  return (
    <motion.div className="flex gap-6" style={{ x }}>
    {AboutTestimonials.map((items, index) => {
        return (
        <div
            className="single-testimonial-card rounded-xl shadow-2xl min-w-[500px]"
            key={index}
        >
            <div className="top-heading-testi-part flex items-center gap-4 pt-8 px-8 pb-3">
            <div className="left-image">
                <img
                className="w-20 h-20 rounded-full"
                src={items.image}
                alt=""
                />
            </div>
            <div className="test-inner-head">
                <h2 className="text-xl font-semibold font-Manrope">
                {items.title}
                </h2>
                <div className="rating-stars">
                <ul className="flex items-center gap-1">
                    {[...Array(items.rating)].map((raters, starIndex) => (
                    <li key={starIndex}>
                        <i className="bi bi-star-fill"></i>
                    </li>
                    ))}
                </ul>
                </div>
            </div>
            </div>
            <div className="testimonial-content pt-3 px-8 pb-8 ">
            <p className="text-base font-Rubik text-homeblack min-h-[150px]">
                {items.desc}
            </p>
            </div>
        </div>
        );
    })}
    </motion.div>
  );
};

export default Testimonials;
