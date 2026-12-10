const express = require('express')

class ArticleAdminRouter {

    constructor(articleAdminController) {
        this.router = express.Router()
        this.articleAdminController = articleAdminController

        this.configureRoutes()
    }

    configureRoutes() {
        this.router.post('/article/create', this.articleAdminController.createArticle)
        this.router.get('/article/:id', this.articleAdminController.getArticleForEdit)
        this.router.put('/article/:id', this.articleAdminController.updateArticle)
        this.router.delete('/article/:id', this.articleAdminController.deleteArticle)
    }

    getRouter() {
        return this.router
    }
}

module.exports = ArticleAdminRouter