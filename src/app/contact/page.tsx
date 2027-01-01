import ContactForm from "@/components/Contact";
import { Section } from "@/components/ui";
import { profile as me } from "@/data/profile";
const ext = { target: "_blank", rel: "noopener noreferrer" };
export const metadata = { title: "Contact | Wajid Rao", description: "Contact Wajid Rao about a role or project." };
export default function Contact() {
  return (<>
    <Section id="contact" title="Have a Project in Mind?" intro="Let's discuss your ideas and explore how I can help turn them into practical digital solutions.">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-3 break-words"><p><a className="text-lime" href={`mailto:${me.email}`}>{me.email}</a></p><p><a href={me.linkedin} {...ext}>LinkedIn</a></p><p><a href={me.github} {...ext}>GitHub</a></p><p className="text-mute">{me.location}</p></div>
        <ContactForm />
      </div>
    </Section>
  </>);
}
