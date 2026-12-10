class ArticleController {
    constructor(articleService) {
        this.articleService = articleService;
    }

    getAllArticles = async (req, res) => {
        try {
            const articles = await this.articleService.getAllArticles({
                sort: req.query.sort
            });
            return res.status(200).json({ articles });
        } catch (error) {
            return res.status(500).send(error.message);
        }
    };

    getArticleBySlug = async (req, res) => {
        try {
            const article = await this.articleService.getArticleBySlug(
                req.params.slug
            );
            if (!article) {
                return res.status(404).send('Article not found');
            }
            return res.status(200).json({ article });
        } catch (error) {
            return res.status(500).send(error.message);
        }
    };
}

module.exports = ArticleController;
