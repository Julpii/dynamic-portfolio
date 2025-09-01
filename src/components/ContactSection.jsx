import { Facebook, Github, Instagram, Linkedin, Mail, MapPin, Phone, Download, Loader2 } from "lucide-react";

export const ContactSection = ({ userProfile }) => {
  const contact = userProfile?.portfolio || {};

  return (
    <section id="contact" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Get In <span className="text-primary"> Touch </span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-2-2xl mx-auto">
          Feel free to contact me for projects or collaboration.
          I'm always open to new opportunities
        </p>

        <div className="">
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>

            <div className="flex flex-col md:flex-row gap-6 w-full max-w-3xl mx-auto">
              {/* Email */}
              <div className="flex flex-row items-center gap-4 flex-1">
                <div className="p-3 rounded-full bg-primary/10 flex-shrink-0">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div className="flex flex-col justify-center">
                  <h4 className="font-medium text-left">Email</h4>
                  <a href={`mailto:${contact.email || 'dzulfiqararsyadd@gmail.com'}`}
                    className="text-muted-foreground hover:text-primary transition-colors text-left">
                    {contact.email || 'dzulfiqararsyadd@gmail.com'}
                  </a>
                </div>
              </div>
              {/* Phone */}
              <div className="flex flex-row items-center gap-4 flex-1">
                <div className="p-3 rounded-full bg-primary/10 flex-shrink-0">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div className="flex flex-col justify-center">
                  <h4 className="font-medium text-left">Phone</h4>
                  <a href={`tel:${contact.phone || '+62 813 9176 7647'}`}
                    className="text-muted-foreground hover:text-primary transition-colors text-left">
                    {contact.phone || ''}
                  </a>
                </div>
              </div>
              {/* Location */}
              <div className="flex flex-row items-center gap-4 flex-1">
                <div className="p-3 rounded-full bg-primary/10 flex-shrink-0">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div className="flex flex-col justify-center">
                  <h4 className="font-medium text-left">Location</h4>
                  <a className="text-muted-foreground hover:text-primary transition-colors text-left">
                    {contact.location || 'Duren Sawit, Jakarta Timur, DKI Jakarta'}
                  </a>
                </div>
              </div>
            </div>
            <div className="pt-8">
              <h4 className="font-medium mb-4"> Connect With Me</h4>
              <div className="flex space-x-4 justify-center">
                <a href={(contact.socialLinks?.linkedin) || "https://www.linkedin.com/in/dzulfiqar-arsyad-a4a09137b/"} target="_blank">
                  <Linkedin />
                </a>

                <a href={(contact.socialLinks?.twitter) || "https://www.instagram.com/dzlfqar_ar/"} target="_blank">
                  <Instagram />
                </a>

                <a href={(contact.socialLinks?.github) || "https://github.com/yourusername"} target="_blank">
                  <Github />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
