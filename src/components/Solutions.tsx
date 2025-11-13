import React from "react";
import Tribox from "./Tribox";
import Card from "./Card";
import cardsData from '../utilities/cards.json';

import * as Icons from 'lucide-react';
import bg2 from '../assets/bg-2.png';
import type { LucideIcon } from "lucide-react";

export default function Solutions() {
    return (
        <React.Fragment>
            <Tribox />
            <div className="solutions">
                <h2>Solutions</h2>

                <div className="cards">
                    {cardsData.map((card, index) => {
                        const Icon = Icons[card.icon as keyof typeof Icons] as LucideIcon;
                        return (
                            <Card
                                key={index}
                                icon={Icon}
                                title={card.title}
                                description={card.description}
                                height={card.height}
                                width={card.width}
                            />
                        )
                    })}
                </div>

                <div className="solutions-footer">
                    <img src={bg2} alt="Background 2" height={200} width={450} />

                    <h3>Need a solution you don't see here?</h3>
                    <p>
                        Grayson offers consulting and strategy services tailored to unique use cases across industries.
                    </p>
                </div>
            </div>
        </React.Fragment>
    )
}