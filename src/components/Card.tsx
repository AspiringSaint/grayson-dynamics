import type { LucideIcon } from "lucide-react"

type CardProps = {
    icon?: LucideIcon,
    title: string,
    description: string
    height?: number,
    width?: number
}

export default function Card({ 
    icon: Icon, 
    title, 
    description, 
    height = 68, 
    width = 48
}: CardProps ) {
    return (
        <div className="card">
            <div className="card-title">
                {Icon && <Icon height={height} width={width} color="#FFBD59" />}
                <p>{title}</p>
            </div>
            <div className="card-description">
                <p>{description}</p>
            </div>
        </div>
    )
}