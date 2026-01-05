function ArticleContent({ content }) {
  return (
    <div className="max-w-none space-y-8 sm:space-y-10">
      {content.map((item, index) => {
        if (item.type === 'paragraph') {
          return (
            <p key={index} className="text-base sm:text-lg text-gray-700 leading-relaxed tracking-wide">
              {item.text}
            </p>
          )
        }

        if (item.type === 'image') {
          return (
            <figure key={index} className="my-10 sm:my-12">
              <img
                src={item.url}
                alt={item.alt}
                className="w-full h-auto rounded-xl shadow-md"
              />
              {item.alt && (
                <figcaption className="text-center text-gray-500 text-xs sm:text-sm mt-3 italic">
                  {item.alt}
                </figcaption>
              )}
            </figure>
          )
        }

        return null
      })}
    </div>
  )
}

export default ArticleContent
