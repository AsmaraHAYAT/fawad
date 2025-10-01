import Image from "next/image";

export default function About() {
  return (
    <div className="page">
      <h1>About Healthy Living</h1>
      <p>
        Healthy Living is a blog dedicated to spreading awareness about the
        importance of taking care of both body and mind. Our goal is to provide
        tips and resources that can help you achieve long-term wellness.
      </p>
      <Image src="/about.jpg" alt="About Healthy Living" width={500} height={300} />
    </div>
  );
}
