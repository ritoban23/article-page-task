function ArticleHeader({ title, author, date, featuredImage }) {
  return (
    <header className="mb-8 sm:mb-10">
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-gray-900 leading-tight mb-3 sm:mb-4 tracking-tight">
        {title}
      </h1>
      
      <div className="flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-3 text-gray-600 mb-6 sm:mb-8 text-xs sm:text-sm">
        <span className="font-medium text-gray-800">{author}</span>
        <span className="hidden sm:inline text-gray-300">•</span>
        <time className="text-gray-500">{date}</time>
      </div>

      <img
        src={featuredImage}
        alt={title}
        className="w-full h-auto rounded-xl shadow-lg object-cover"
      />
    </header>
  )
}

export default ArticleHeader
