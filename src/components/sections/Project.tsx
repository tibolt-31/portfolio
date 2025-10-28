import { GiStarSwirl } from "react-icons/gi";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import { url } from "inspector";

export default function Projects() {
    const projects = [
        {
            title: "Multiplayer Quiz Game",
            description: "A real-time multiplayer team based quiz game built with React and Supabase, allowing teams to compete against each other in various trivia categories. The innovative thing here is that each questions can have multiple good answers every time you answer right you're  winning points for your team and remove points by the other, the first one to 100 points win the game",
            url: "#",
        },
        {
            title: "Capgemi mountains accurate weather",
            description: "The goal of this project in collaboration with Capgemini, was to provide accurate weather forecasts for mountain regions. By leveraging advanced meteorological data using small weather stations placed in strategic locations, we can gather real-time information on temperature, humidity, wind speed, and atmospheric pressure",
        },
    ];

    return (
        <section className=" max-w-4xl mx-auto relative flex flex-col justify-center">
            <div className="flex mb-12">
                <GiStarSwirl className="w-8 h-8 rotateZ transition-all mr-2" /><p className="text-3xl font-thin">My recent projects</p>
            </div>

            <div className="relative z-20 grid grid-cols-2 gap-8">
                {projects.map(({ title, description, url }, i) => (
                    <CardContainer className="inter-var">
                        <CardBody className="relative group/card h-auto rounded-2xl p-6 border  ">
                            <CardItem
                                translateZ="50"
                                className="text-2xl font-bold"
                            >
                                {title}
                            </CardItem>
                            <CardItem translateZ="100" className="w-full mt-4">
                                <img
                                    src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2560&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                    className="h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                                    alt="thumbnail"
                                />
                            </CardItem>
                            <CardItem
                                as="p"
                                className="font-extralight mt-4"
                                translateZ="60">
                                {description}
                            </CardItem>
                            {url && (<CardItem
                                as="button"
                                translateZ="60"
                            >
                                <a href={url} target="_blank" rel="noopener noreferrer">
                                    <button className="px-4 py-4 w-full mt-4 bg-secondary cursor-pointer font-bold text-secondary-foreground rounded-lg hover:bg-secondary/80 transition">Check it</button>
                                </a>
                            </CardItem>)}

                        </CardBody>
                    </CardContainer>
                ))}
            </div>

        </section>
    );
}
