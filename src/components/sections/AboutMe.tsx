import { GiStarSwirl } from "react-icons/gi";

export default function AboutMe() {
    return (
        <section className="h-screen max-w-4xl mx-auto relative  flex flex-col justify-center" >
            <div className="flex mb-6">
                <GiStarSwirl className="w-8 h-8 rotateZ transition-all mr-2" /><p className="text-3xl font-thin">About me</p>
            </div>
            <p className="text-6xl font-extralight">I just love making things I'd actually use — and nothing's more rewarding than seeing others get excited about them too.</p>
            <p className="text-2xl font-extralight mt-8">
                I’m a full-stack developer who loves bringing ideas to life through elegant, high-performing solutions. My focus is on crafting user experiences that feel seamless, responsive, and purposeful.
                <br></br>                <br></br>
                Beyond development, I’m driven by curiosity — I like experimenting with 3D modeling, animation, music, and even game development. I’m not afraid to step outside my comfort zone, because learning something new always fuels my creativity.
                <br></br>                <br></br>
                When I’m not coding, you’ll find me playing music, running, or brainstorming new project ideas with others. For me, building is as much about people and ideas as it is about technology.
            </p>
        </section>

    );
}
