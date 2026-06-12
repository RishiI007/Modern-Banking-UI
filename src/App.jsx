import React from "react";
import Section1 from "./components/section1/Section1";

const App = () => {
  const user = [
    {
      id: 1,
      img: "https://media.istockphoto.com/id/2251536709/photo/professional-colleagues-discussing-work-in-a-modern-office-hallway.jpg?s=612x612&w=0&k=20&c=WHpffApj58smV5qe6PfUSY41ZCl0DTwfvWjl6sq-YhQ=",
      intro:
        "Customers who actively use the product, have access to credit facilities, and are satisfied with their overall banking experience.",
      tag: "Satisfied",
    },
    {
      id: 2,
      img: "https://plus.unsplash.com/premium_photo-1661757403301-ae68e1f1b827?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfDF8MHx8fDA%3D",
      intro:
        "Limited access to credit and financial services creates opportunities for targeted solutions and deeper engagement.",
      tag: "Underserved",
    },
    {
      id: 3,
      img: "https://images.unsplash.com/photo-1600275669283-4bf2bb8a990c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHwxfDB8fHww",
      intro:
        "Access to banking exists, yet engagement with credit, savings, and investment solutions remains low.",
      tag: "Underbanked",
    },
    {
      id: 4,
      img: "https://media.istockphoto.com/id/2251536709/photo/professional-colleagues-discussing-work-in-a-modern-office-hallway.jpg?s=612x612&w=0&k=20&c=WHpffApj58smV5qe6PfUSY41ZCl0DTwfvWjl6sq-YhQ=",
      intro:
        "Customers who actively use the product, have access to credit facilities, and are satisfied with their overall banking experience.",
      tag: "Satisfied",
    },
    {
      id: 5,
      img: "https://plus.unsplash.com/premium_photo-1661757403301-ae68e1f1b827?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfDF8MHx8fDA%3D",
      intro:
        "Limited access to credit and financial services creates opportunities for targeted solutions and deeper engagement.",
      tag: "Underserved",
    },
    {
      id: 6,
      img: "https://images.unsplash.com/photo-1600275669283-4bf2bb8a990c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHwxfDB8fHww",
      intro:
        "Access to banking exists, yet engagement with credit, savings, and investment solutions remains low.",
      tag: "Underbanked",
    },
  ];
  return (
    <div>
      <Section1 user={user} />
    </div>
  );
};

export default App;
