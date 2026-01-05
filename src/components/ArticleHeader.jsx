function ArticleHeader({ title, author, date, featuredImage }) {
  return (
    <header className="mb-8">
      <h1 className="text-4xl font-bold text-gray-900 leading-tight mb-4">
        {title}
      </h1>
      
      <div className="flex items-center gap-4 text-gray-600 mb-6">
        <span className="font-medium">{author}</span>
        <span className="text-gray-400">•</span>
        <time>{date}</time>
      </div>

      <img
        src={featuredImage}
        alt={title}
        className="w-full h-auto rounded-lg shadow-md object-cover"
      />
    </header>
  )
}

export default ArticleHeader
