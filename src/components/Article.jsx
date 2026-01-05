import articleData from '../../article.json'
import ArticleHeader from './ArticleHeader'
import ArticleContent from './ArticleContent'

function Article() {
  const { title, author, date, featuredImage, content } = articleData

  return (
    <article className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 py-12">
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
