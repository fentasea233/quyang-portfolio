// 项目封面：真实作品图（手机样机合成）+ 渐变遮罩 + 指标/标签叠加
export default function ProjectCover({ project }) {
  const { id, title, cover, metric, metricCaption, category } = project
  return (
    <div className={`cover cover-${id}`}>
      <img
        className="cover-img"
        src={`${import.meta.env.BASE_URL}images/projects/cover-${cover}.webp`}
        alt={title}
        loading="lazy" decoding="async"
        draggable={false}
      />
      <div className="cover-tint" />
      <span className="cover-tag">{category}</span>
      {metric && (
        <>
          <div className="cover-metric">
            {metric.num}
            <span>{metric.suffix}</span>
          </div>
          <div className="cover-caption">{metricCaption}</div>
        </>
      )}
      <div className="cover-title">{title}</div>
    </div>
  )
}
