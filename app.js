const express = require('express')

const Article = require('./models/Article')
const Author = require('./models/Author')
const Tag = require('./models/Tag')

const ArticleRepository = require('./repositories/ArticleRepository')
const AuthorRepository = require('./repositories/AuthorRepository')
const TagRepository = require('./repositories/TagRepository')
const ArticleService = require('./services/ArticleService')
const AuthorService = require('./services/AuthorService')
const TagService = require('./services/TagService')
const ArticleController = require('./controllers/ArticleController')
const AuthorController = require('./controllers/AuthorController')
const TagController = require('./controllers/TagController')
const ArticleRouter = require('./routes/ArticleRouter')
const AuthorRouter = require('./routes/AuthorRouter')
const TagRouter = require('./routes/TagRouter')
const ArticleAdminRepository = require('./repositories/admin/ArticleRepository')
const ArticleAdminController = require('./controllers/admin/ArticleController')
const ArticleAdminRouter = require('./routes/admin/ArticleRouter')
const ArticleAdminService = require('./services/admin/ArticleService')

class Application {
    constructor(database) {
        this.database = database;
        this.app = express();
        this.port = process.env.PORT || 3012;

        this.initMiddlewares();
        this.initRoutes();
    }

    initMiddlewares() {
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));
    }

    initRoutes() {
        const articleRepository = new ArticleRepository(Article, Author, Tag)
        const articleService = new ArticleService(articleRepository)
        const articleController = new ArticleController(articleService)
        const articleRouter = new ArticleRouter(articleController)
        const authorRepository = new AuthorRepository(Author, Article)
        const authorService = new AuthorService(authorRepository)
        const authorController = new AuthorController(authorService)
        const authorRouter = new AuthorRouter(authorController)
        const tagRepository = new TagRepository(Tag, Article)
        const tagService = new TagService(tagRepository)
        const tagController = new TagController(tagService)
        const tagRouter = new TagRouter(tagController)

        this.app.use('/', articleRouter.getRouter())
        this.app.use('/authors', authorRouter.getRouter())
        this.app.use('/tags', tagRouter.getRouter())

        const articleAdminRepository = new ArticleAdminRepository(Article, Author, Tag)
        const articleAdminService = new ArticleAdminService(articleAdminRepository)
        const articleAdminController = new ArticleAdminController(articleAdminService)
        const articleAdminRouter = new ArticleAdminRouter(articleAdminController)

        this.app.use('/admin', articleAdminRouter.getRouter())
    }

    start() {
        this.app.listen(this.port, () => {
            console.log(
                `Yoga Blog server is running on port http://localhost:${this.port}`
            );
        });
    }
}

module.exports = Application;