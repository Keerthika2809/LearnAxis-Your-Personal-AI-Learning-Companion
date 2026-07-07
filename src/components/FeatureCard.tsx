interface FeatureCardProps {
    title: string;
    description: string;
    icon: string;
    onClick: () => void;
  }
  
  export default function FeatureCard({
    title,
    description,
    icon,
    onClick,
  }: FeatureCardProps) {
    return (
        <div
        onClick={onClick}
        className="group cursor-pointer rounded-3xl bg-gradient-to-br from-white to-purple-50 border border-purple-100 p-6 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
      >
        <div className="text-5xl mb-5 group-hover:scale-125 transition duration-300">
    {icon}
</div>
       <h2 className="text-xl font-bold text-purple-700 group-hover:text-indigo-600">
    {title}
</h2>
        <p className="text-gray-600 mt-2">{description}</p>
      </div>
    );
  }