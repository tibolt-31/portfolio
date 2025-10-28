import { GiStarSwirl } from "react-icons/gi";
import { useState } from "react";
import SpotlightCard from "../ui/SpotlightCard";

export default function Experiences() {

    const experiences = [
        {
            company: "Feeling Sports",
            title: "Fullstack web developer",
            image: "/assets/companies/feelingsports-logo.webp",
            period: "Sept 2021 - Today · 5 years",
            description: "",
        },
        {
            company: "Feeling Sports",
            title: "Fullstack web developer",
            image: "/assets/companies/feelingsports-logo.webp",
            period: "Mar 2020 - Aug 2021 · 1 year and 6 months",
        },
        {
            company: "Chausson Matériaux",
            title: "Fullstack web developer",
            image: "/assets/companies/chausson-logo.webp",
            period: "Apr 2019 - Aug 2019 · 5 months",
        },
        {
            company: "WeFarmUp",
            title: "Fullstack web developer",
            image: "assets/companies/wefarmup-logo.webp",
            period: "Oct 2018 - Dec 2019 · 6 months",
        },
        {
            company: "Thales Services",
            title: "Software engineer",
            image: "/assets/companies/thales-logo.webp",
            period: "Jul 2017 - Dec 2017 · 6 months",
        },
    ];

    const [selected, setSelected] = useState(0);


    return (
        <section className="section max-w-4xl mx-auto relative flex flex-col justify-center">
            <div className="flex mb-12">
                <GiStarSwirl className="w-8 h-8 rotateZ transition-all mr-2" /><p className="text-3xl font-thin"> My professional journey</p>
            </div>
            <div className="grid grid-cols-2 gap-8">
                {experiences.map(({ company, title, image, period }, i) => (
                    <div onClick={() => setSelected(i)}>
                        <SpotlightCard key={i} className="my-2 flex gap-4 p-2 items-center cursor-pointer" >
                            <img src={image} className="w-16 h-16 rounded-2xl"></img>
                            <div>
                                <p className="font-bold text-xl">{title}</p>
                                <p className="font-extralight">{company}</p>
                                <p className="font-extralight">{period}</p>
                            </div>
                        </SpotlightCard>
                    </div>
                ))}
            </div>

        </section>
    );
}
