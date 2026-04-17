export default function ProjectCard({ title, category, image }) {
  return (
    <div className="bg-background border border-muted/30 rounded-xl overflow-hidden hover:border-primary transition-all group">
      <div className="aspect-video bg-muted/20 flex items-center justify-center overflow-hidden">
        {image ? (
          <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        ) : (
          <div className="text-muted text-6xl">🖼️</div>
        )}
      </div>
      <div className="p-6">
        <span className="text-primary text-sm font-semibold">{category}</span>
        <h3 className="text-xl font-bold text-text mt-2 font-heading">{title}</h3>
      </div>
    </div>
  )
}
