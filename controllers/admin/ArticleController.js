const mongoose = require('mongoose');
const ArticleController = require('../ArticleController');

class ArticleAdminController extends ArticleController {

    constructor(articleAdminService) {
        super(articleAdminService)
    }

    createArticle = async (req, res) => {
        if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
            return res.status(400).send(
                'Request body is required. Send article data as JSON.'
            );
        }

        const {
            name,
            slug,
            image,
            body,
            author_id,
            tags
        } = req.body;

        const article = await this.articleService.createArticle({
            name,
            slug,
            image,
            body,
            author_id,
            tags
        })

        return res.status(201).json({
            message: 'New article is added',
            article
        })
    }

    getArticleForEdit = async (req, res) => {
        if (!mongoose.isObjectIdOrHexString(req.params.id)) {
            return res.status(400).send('Invalid article id');
        }

        try {
            const data = await this.articleService.getArticleForEdit(req.params.id);
            if (!data) {
                return res.status(404).send('Article not found');
            }
            return res.status(200).json(data);
        } catch (error) {
            return res.status(500).send(error.message);
        }
    }

    updateArticle = async (req, res) => {
        if (!mongoose.isObjectIdOrHexString(req.params.id)) {
            return res.status(400).send('Invalid article id');
        }

        const { name, slug, image, body, author_id, tags } = req.body || {};
        if (
            ![name, slug, image, body].every(
                value => typeof value === 'string' && value.trim()
            ) ||
            !mongoose.isObjectIdOrHexString(author_id) ||
            !Array.isArray(tags) ||
            !tags.every(mongoose.isObjectIdOrHexString)
        ) {
            return res.status(400).send('Invalid article data');
        }

        try {
            const article = await this.articleService.updateArticle(
                req.params.id,
                { name, slug, image, body, author_id, tags }
            );
            if (!article) {
                return res.status(404).send('Article not found');
            }
            return res.status(200).json({ article });
        } catch (error) {
            if (error.code === 11000) {
                return res.status(409).send('An article with this slug already exists');
            }
            if (error.name === 'ValidationError' || error.name === 'CastError') {
                return res.status(400).send(error.message);
            }
            return res.status(500).send(error.message);
        }
    }

    deleteArticle = async (req, res) => {
        if (!mongoose.isObjectIdOrHexString(req.params.id)) {
            return res.status(400).send('Invalid article id');
        }

        try {
            const result = await this.articleService.deleteArticle(req.params.id);
            if (result.deletedCount === 0) {
                return res.status(404).send('Article not found');
            }
            return res.status(200).json({ message: 'Article deleted' });
        } catch (error) {
            return res.status(500).send(error.message);
        }
    }
}

module.exports = ArticleAdminController