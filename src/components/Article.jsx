import articleData from '../../article.json'
import ArticleHeader from './ArticleHeader'
import ArticleContent from './ArticleContent'

function Article() {
  const { title, author, date, featuredImage, content } = articleData

  return (
    <article className="min-h-screen bg-gradient-to-r from-[#f5e7de] to-[#f5e7de] flex items-start justify-center">
      <div className="w-full max-w-2xl px-6 sm:px-8 py-20 sm:py-20 md:py-24">
        <ArticleHeader
          title={title}
          author={author}
          date={date}
          featuredImage={featuredImage}
        />
        <ArticleContent content={content} />
      </div>
    </article>
  )
}

export default Article
