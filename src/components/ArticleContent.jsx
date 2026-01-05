function ArticleContent({ content }) {
  return (
    <div className="prose prose-lg max-w-none">
      {content.map((item, index) => {
        if (item.type === 'paragraph') {
          return (
            <p key={index} className="text-gray-700 leading-relaxed mb-6">
              {item.text}
            </p>
          )
        }

        if (item.type === 'image') {
          return (
            <figure key={index} className="my-8">
              <img
                src={item.url}
                alt={item.alt}
                className="w-full h-auto rounded-lg shadow-sm"
              />
              {item.alt && (
                <figcaption className="text-center text-gray-500 text-sm mt-2">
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
