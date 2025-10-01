import Image from "next/image";

export default function Contact() {
  return (
    <div className="page">
      <h1>Contact Us</h1>
      <p>
        Got questions about living healthy? Reach out to us via email or social
        media, and let’s build a supportive community together.
      </p>
      <Image src="/contact.jpg" alt="Contact Healthy Living" width={500} height={300} />
    </div>
  );
}
