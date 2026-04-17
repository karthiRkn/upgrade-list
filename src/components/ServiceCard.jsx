export default function ServiceCard({ icon: Icon, title, description, technologies, number }) {
  return (
    <div className="bg-background border border-muted/30 p-8 rounded-xl hover:border-primary transition-all duration-300 group">
      {number && (
        <div className="text-primary text-xl font-bold mb-4">{number}</div>
      )}
      <div className="flex items-center mb-4">
        {Icon && <Icon className="text-primary text-3xl mr-3" />}
        <h3 className="text-2xl font-bold text-text font-heading">{title}</h3>
      </div>
      <p className="text-muted mb-6 leading-relaxed">{description}</p>
      {technologies && (
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech, idx) => (
            <span key={idx} className="bg-muted/20 text-text text-sm px-3 py-1 rounded-lg">
              {tech}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
