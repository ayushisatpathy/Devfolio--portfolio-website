// import {
//   Mail,
//   Phone,
//   MapPin,
//   Send,
//   CheckCircle,
//   AlertCircle,
// } from "lucide-react";
// import { Button } from "@/components/Button";
// import { useState } from "react";
// import emailjs from "@emailjs/browser";

// const contactInfo = [
//   {
//     icon: Mail,
//     label: "Email",
//     value: "pedro@example.com",
//     href: "mailto:pedro@example.com",
//   },
//   {
//     icon: Phone,
//     label: "Phone",
//     value: "+1 (555) 123-4567",
//     href: "tel:+15551234567",
//   },
//   {
//     icon: MapPin,
//     label: "Location",
//     value: "San Francisco, CA",
//     href: "#",
//   },
// ];

// export const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });
//   const [isLoading, setIsLoading] = useState(false);
//   const [submitStatus, setSubmitStatus] = useState({
//     type: null, // 'success' or 'error'
//     message: "",
//   });

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     setIsLoading(true);
//     setSubmitStatus({ type: null, message: "" });
//     try {
//       const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
//       const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
//       const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

//       if (!serviceId || !templateId || !publicKey) {
//         throw new Error(
//           "EmailJS configuration is missing. Please check your environment variables."
//         );
//       }

//       await emailjs.send(
//         serviceId,
//         templateId,
//         {
//           name: formData.name,
//           email: formData.email,
//           message: formData.message,
//         },
//         publicKey
//       );

//       setSubmitStatus({
//         type: "success",
//         message: "Message sent successfully! I'll get back to you soon.",
//       });
//       setFormData({ name: "", email: "", message: "" });
//     } catch (err) {
//       console.error("EmailJS error:", error);
//       setSubmitStatus({
//         type: "error",
//         message:
//           error.text || "Failed to send message. Please try again later.",
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };
//   return (
//     <section id="contact" className="py-32 relative overflow-hidden">
//       <div className="absolute top-0 left-0 w-full h-full">
//         <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
//         <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
//       </div>

//       <div className="container mx-auto px-6 relative z-10">
//         {/* Section Header */}
//         <div className="text-center max-w-3xl mx-auto mb-16">
//           <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
//             Get In Touch
//           </span>
//           <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
//             Let's build{" "}
//             <span className="font-serif italic font-normal text-white">
//               something great.
//             </span>
//           </h2>
//           <p className="text-muted-foreground animate-fade-in animation-delay-200">
//             Have a project in mind? I'd love to hear about it. Send me a message
//             and let's discuss how we can work together.
//           </p>
//         </div>

//         <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
//           <div className="glass p-8 rounded-3xl border border-primary/30 animate-fade-in animation-delay-300">
//             <form className="space-y-6" onSubmit={handleSubmit}>
//               <div>
//                 <label
//                   htmlFor="name"
//                   className="block text-sm font-medium mb-2"
//                 >
//                   Name
//                 </label>
//                 <input
//                   id="name"
//                   type="text"
//                   required
//                   placeholder="Your name..."
//                   value={formData.name}
//                   onChange={(e) =>
//                     setFormData({ ...formData, name: e.target.value })
//                   }
//                   className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="email"
//                   type="email"
//                   className="block text-sm font-medium mb-2"
//                 >
//                   Email
//                 </label>
//                 <input
//                   required
//                   placeholder="your@email.com"
//                   value={formData.email}
//                   onChange={(e) =>
//                     setFormData({ ...formData, email: e.target.value })
//                   }
//                   className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
//                 />
//               </div>

//               <div>
//                 <label
//                   htmlFor="message"
//                   className="block text-sm font-medium mb-2"
//                 >
//                   Message
//                 </label>
//                 <textarea
//                   rows={5}
//                   required
//                   value={formData.message}
//                   onChange={(e) =>
//                     setFormData({ ...formData, message: e.target.value })
//                   }
//                   placeholder="Your message..."
//                   className="w-full px-4 py-3 bg-surface rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
//                 />
//               </div>

//               <Button
//                 className="w-full"
//                 type="submit"
//                 size="lg"
//                 disabled={isLoading}
//               >
//                 {isLoading ? (
//                   <>Sending...</>
//                 ) : (
//                   <>
//                     Send Message
//                     <Send className="w-5 h-5" />
//                   </>
//                 )}
//               </Button>

//               {submitStatus.type && (
//                 <div
//                   className={`flex items-center gap-3
//                      p-4 rounded-xl ${
//                        submitStatus.type === "success"
//                          ? "bg-green-500/10 border border-green-500/20 text-green-400"
//                          : "bg-red-500/10 border border-red-500/20 text-red-400"
//                      }`}
//                 >
//                   {submitStatus.type === "success" ? (
//                     <CheckCircle className="w-5 h-5 shrink-0" />
//                   ) : (
//                    <AlertCircle className="w-5 h-5 shrink-0" />
//                   )}
//                   <p className="text-sm">{submitStatus.message}</p>
//                 </div>
//               )}
//             </form>
//           </div>

//           {/* Contact Info */}
//           <div className="space-y-6 animate-fade-in animation-delay-400">
//             <div className="glass rounded-3xl p-8">
//               <h3 className="text-xl font-semibold mb-6">
//                 Contact Information
//               </h3>
//               <div className="space-y-4">
//                 {contactInfo.map((item, i) => (
//                   <a
//                     key={i}
//                     href={item.href}
//                     className="flex items-center gap-4 p-4 rounded-xl hover:bg-surface transition-colors group"
//                   >
//                     <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
//                       <item.icon className="w-5 h-5 text-primary" />
//                     </div>
//                     <div>
//                       <div className="text-sm text-muted-foreground">
//                         {item.label}
//                       </div>
//                       <div className="font-medium">{item.value}</div>
//                     </div>
//                   </a>
//                 ))}
//               </div>
//             </div>

//             {/* Availability Card */}
//             <div className="glass rounded-3xl p-8 border border-primary/30">
//               <div className="flex items-center gap-3 mb-4">
//                 <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
//                 <span className="font-medium">Currently Available</span>
//               </div>
//               <p className="text-muted-foreground text-sm">
//                 I'm currently open to new opportunities and exciting projects.
//                 Whether you need a full-time engineer or a freelance consultant,
//                 let's talk!
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import { Button } from "@/components/Button";

import emailjs from "@emailjs/browser";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "ayushisatpathy2004@gmail.com",
    href: "mailto:ayushisatpathy2004@gmail.com",
  },

  {
    icon: Phone,
    label: "Phone",
    value: "+91-9870583055",
    href: "tel:+919870583055",
  },

  {
    icon: MapPin,
    label: "Location",
    value: "India",
    href: "#",
  },
];

export const Contact = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const [submitStatus, setSubmitStatus] = useState({
    type: null,
    message: "",
  });

//   const handleSubmit = async (e) => {

//     e.preventDefault();

//     setIsLoading(true);

//     setSubmitStatus({
//       type: null,
//       message: "",
//     });

//     try {

//       const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;

//       const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

//       const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

//       if (!serviceId || !templateId || !publicKey) {

//         throw new Error(
//           "EmailJS configuration is missing."
//         );

//       }

//       await emailjs.send(

//         serviceId,

//         templateId,

//         {
//           name: formData.name,
//           email: formData.email,
//           message: formData.message,
//         },

//         publicKey

//       );

//       setSubmitStatus({
//         type: "success",
//         message: "Message sent successfully!",
//       });

//       setFormData({
//         name: "",
//         email: "",
//         message: "",
//       });

//     } catch (error) {

//       console.error(error);

//       setSubmitStatus({
//         type: "error",
//         message: "Failed to send message. Please try again.",
//       });

//     } finally {

//       setIsLoading(false);

//     }

//   };
const handleSubmit = async (e) => {

  e.preventDefault();

  setIsLoading(true);

  setSubmitStatus({
    type: null,
    message: "",
  });

  try {

    const serviceId =
      import.meta.env.VITE_EMAILJS_SERVICE_ID;

    const templateId =
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

    const publicKey =
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    console.log("Service ID:", serviceId);
    console.log("Template ID:", templateId);
    console.log("Public Key:", publicKey);

    if (!serviceId || !templateId || !publicKey) {

      throw new Error(
        "EmailJS configuration missing. Check your .env file."
      );

    }

    await emailjs.send(

      serviceId,

      templateId,

      {
        name: formData.name,
        email: formData.email,
        message: formData.message,
      },

      publicKey

    );

    setSubmitStatus({
      type: "success",
      message: "Message sent successfully! I'll get back to you soon.",
    });

    setFormData({
      name: "",
      email: "",
      message: "",
    });

  } catch (err) {

    console.error("EmailJS Error:", err);

    setSubmitStatus({
      type: "error",
      message:
        err?.text ||
        err?.message ||
        "Failed to send message. Please try again later.",
    });

  } finally {

    setIsLoading(false);

  }

};
  return (

    <section
      id="contact"
      className="relative py-32 px-6 lg:px-16 bg-black overflow-hidden"
    >

      {/* BACKGROUND GLOWS */}

      <div className="absolute top-0 left-0 w-96 h-96 bg-teal-500/10 blur-3xl rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/10 blur-3xl rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* HEADER */}

        <div className="text-center mb-20">

          <p className="text-teal-400 uppercase tracking-[6px] mb-4">
            Contact
          </p>

          <h2 className="text-5xl md:text-6xl font-bold mb-6">

            Let's build{" "}

            <span
              className="
              bg-gradient-to-r
              from-teal-400
              via-cyan-300
              to-blue-400
              bg-clip-text
              text-transparent
            "
            >
              something amazing.
            </span>

          </h2>

          <p className="text-zinc-400 max-w-2xl mx-auto text-lg">

            Have a project idea or opportunity in mind?
            Feel free to reach out and let's create something impactful together.

          </p>

        </div>

        {/* GRID */}

        <div className="grid lg:grid-cols-2 gap-12">

          {/* CONTACT FORM */}

          <div
            className="
            bg-white/5
            border border-white/10
            backdrop-blur-md
            rounded-3xl
            p-8
          "
          >

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              {/* NAME */}

              <div>

                <label className="block text-sm mb-2 text-zinc-300">
                  Name
                </label>

                <input
                  type="text"
                  required
                  placeholder="Your name..."
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value,
                    })
                  }
                  className="
                  w-full
                  px-4 py-4
                  rounded-2xl
                  bg-black/40
                  border border-white/10
                  focus:border-teal-400
                  outline-none
                  transition-all duration-300
                "
                />

              </div>

              {/* EMAIL */}

              <div>

                <label className="block text-sm mb-2 text-zinc-300">
                  Email
                </label>

                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      email: e.target.value,
                    })
                  }
                  className="
                  w-full
                  px-4 py-4
                  rounded-2xl
                  bg-black/40
                  border border-white/10
                  focus:border-teal-400
                  outline-none
                  transition-all duration-300
                "
                />

              </div>

              {/* MESSAGE */}

              <div>

                <label className="block text-sm mb-2 text-zinc-300">
                  Message
                </label>

                <textarea
                  rows={6}
                  required
                  placeholder="Write your message..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      message: e.target.value,
                    })
                  }
                  className="
                  w-full
                  px-4 py-4
                  rounded-2xl
                  bg-black/40
                  border border-white/10
                  focus:border-teal-400
                  outline-none
                  resize-none
                  transition-all duration-300
                "
                ></textarea>

              </div>

              {/* BUTTON */}

              <Button
                className="w-full"
                type="submit"
                size="lg"
                disabled={isLoading}
              >

                {isLoading ? (

                  <>Sending...</>

                ) : (

                  <div className="flex items-center gap-2">

                    Send Message

                    <Send className="w-5 h-5" />

                  </div>

                )}

              </Button>

              {/* STATUS */}

              {submitStatus.type && (

                <div
                  className={`
                    flex items-center gap-3
                    p-4 rounded-2xl
                    ${
                      submitStatus.type === "success"
                        ? "bg-green-500/10 border border-green-500/20 text-green-400"
                        : "bg-red-500/10 border border-red-500/20 text-red-400"
                    }
                  `}
                >

                  {submitStatus.type === "success" ? (

                    <CheckCircle className="w-5 h-5 shrink-0" />

                  ) : (

                    <AlertCircle className="w-5 h-5 shrink-0" />

                  )}

                  <p className="text-sm">
                    {submitStatus.message}
                  </p>

                </div>

              )}

            </form>

          </div>

          {/* CONTACT INFO */}

          <div className="space-y-6">

            {/* INFO CARD */}

            <div
              className="
              bg-white/5
              border border-white/10
              backdrop-blur-md
              rounded-3xl
              p-8
            "
            >

              <h3 className="text-2xl font-semibold mb-8">
                Contact Information
              </h3>

              <div className="space-y-5">

                {contactInfo.map((item, i) => (

                  <a
                    key={i}
                    href={item.href}
                    className="
                    flex items-center gap-4
                    p-4 rounded-2xl
                    hover:bg-white/5
                    transition-all duration-300
                    group
                  "
                  >

                    <div
                      className="
                      w-14 h-14
                      rounded-2xl
                      bg-teal-500/10
                      flex items-center justify-center
                      group-hover:bg-teal-500/20
                      transition-all duration-300
                    "
                    >

                      <item.icon className="w-6 h-6 text-teal-400" />

                    </div>

                    <div>

                      <p className="text-sm text-zinc-500">
                        {item.label}
                      </p>

                      <p className="text-white font-medium">
                        {item.value}
                      </p>

                    </div>

                  </a>

                ))}

              </div>

            </div>

            {/* AVAILABILITY */}

            <div
              className="
              bg-white/5
              border border-teal-500/20
              backdrop-blur-md
              rounded-3xl
              p-8
            "
            >

              <div className="flex items-center gap-3 mb-4">

                <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>

                <span className="font-medium text-white">
                  Currently Available
                </span>

              </div>

              <p className="text-zinc-400 leading-relaxed">

                I'm currently open to internships,
                freelance work, collaborations,
                and exciting full stack development opportunities.

              </p>

            </div>

          </div>

        </div>

      </div>

    </section>

  );
};