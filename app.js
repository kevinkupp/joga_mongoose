const express = require('express')

const Article = require('./models/Article')
const Author = require('./models/Author')

const ArticleRepository = require('./repositories/ArticleRepository')
const ArticleService = require('./services/ArticleService')
const ArticleController = require('./controllers/ArticleController')
const ArticleRouter = require('./routes/ArticleRouter')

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
        const articleRepository = new ArticleRepository(Article, Author)
        const articleService = new ArticleService(articleRepository)
        const articleController = new ArticleController(articleService)
        const articleRouter = new ArticleRouter(articleController)

        this.app.use('/', articleRouter.getRouter())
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