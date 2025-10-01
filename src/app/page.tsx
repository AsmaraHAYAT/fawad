import Image from "next/image";

export default function Home() {
  return (
    <div className="page">
      <h1>Welcome to Healthy Living</h1>
      <p>
        A balanced lifestyle is the key to happiness. Explore articles about
        nutrition, fitness, and wellness that inspire you to live a healthier
        and more energetic life.
      </p>
      <Image src="/home.jpg" alt="Healthy Lifestyle" width={500} height={300} />
    </div>
  );
}
