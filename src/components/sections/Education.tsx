import { GiStarSwirl } from "react-icons/gi";
import { SpotlightCard } from "../ui/SpotlightCard";
import Image from "next/image";

export default function Education() {
    const educations = [
        {
            school: "Epitech",
            image: "/assets/schools/epitech-logo.webp",
            bullets: [
                'Master in Computer Science',
                'Specialization in Software Engineering',
                'Participated in multiple inovative projects',
            ],
            period: "2016 - 2021",
        },
        {
            school: "Chung Ang University",
            image: "/assets/schools/cau-logo.webp",
            bullets: [
                'Exachange semester in Seoul, South Korea',
                'Web development, Game developement and Business Intelligence courses',
                'Badbinton club member',
            ],
            period: "2019",
        },
        {
            school: "High school Sainte-Thérèse",
            image: "/assets/schools/st-logo.webp",
            bullets: [
                'BAC S - Scientific',
                'Spé Physic Chemistry',
                'Basketball option',
            ],
            period: "2016",
        },
    ];

    return (
        <section className="section  max-w-4xl mx-auto relative flex flex-col justify-center">
            <div className="flex mb-12">
                <GiStarSwirl className="w-8 h-8 rotateZ transition-all mr-2" /><p className="text-3xl font-thin"> My professional journey</p>
            </div>

            <div className="relative space-y-8">
                {/* Timeline vertical line */}
                <div className="absolute my-auto left-1/2 top-0 bottom-0 w-3 bg-white/20 transform -translate-x-1/2 rounded-2xl max-"></div>

                {educations.map(({ school, period, bullets }, i) => (
                    <div
                        key={i}
                        className={`relative flex items-center ${i % 2 === 0 ? "justify-start" : "justify-end"
                            }`}
                    >
                        <SpotlightCard className={`w-3/6 relative cursor-pointer 
          ${i % 2 === 0 ? "mr-auto right-5" : "ml-auto left-5 "}`} spotlightColor="rgba(0, 229, 255, 0.2)">
                            <div className={`flex justify-between items-center gap-4 flex-row-reverse`}>

                                <Image width="64" height="64" src={educations[i].image} alt={`${school} logo`} className="w-16 h-16" />
                                <div>
                                    <p ><span className="font-bold text-2xl">{school}</span> - <span className="font-light text-xl">{period}</span></p>
                                    <ul className="mt-3">
                                        {bullets.map((bullet, index) => (
                                            <li key={index} className="text-xl text-muted-foreground mt-2 font-extralight">- {bullet}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                        </SpotlightCard>

                        {/* Dot on the center line */}
                        <div className="absolute left-1/2 w-4 h-4 bg-secondary rounded-full transform -translate-x-1/2"></div>
                    </div>
                ))}
            </div>

        </section>
    );
}
